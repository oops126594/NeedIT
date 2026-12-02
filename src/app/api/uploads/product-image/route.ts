import { currentUser } from "@/lib/current-user";
import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import sharp from "sharp";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads", "products");

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user || (user.role !== "MERCHANT" && user.role !== "ADMIN")) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "invalid-form" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "missing-file" }, { status: 400 });
  }

  if (!ALLOWED_MIME.has(file.type)) {
    return Response.json({ error: "unsupported-type" }, { status: 400 });
  }

  if (file.size <= 0 || file.size > MAX_BYTES) {
    return Response.json({ error: "file-too-large" }, { status: 400 });
  }

  try {
    const raw = Buffer.from(await file.arrayBuffer());
    const processed = await sharp(raw)
      .rotate()
      .flatten({ background: { r: 255, g: 255, b: 255 } })
      .resize(800, 800, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 88 })
      .toBuffer();

    await mkdir(UPLOAD_DIR, { recursive: true });
    const filename = `${randomUUID()}.jpg`;
    await writeFile(path.join(UPLOAD_DIR, filename), processed);

    const uploadedPath = `/api/uploads/product-image/${filename}`;
    return Response.json({ url: uploadedPath, imageUrl: uploadedPath }, { status: 201 });
  } catch {
    return Response.json({ error: "invalid-image" }, { status: 400 });
  }
}
