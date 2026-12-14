import fs from "node:fs";
import path from "node:path";

// Inspect the actual synced configuration, not only the environment used to build it.
export function verifyAndroidServer(root = process.cwd(), allowLocal = process.env.NEEDIT_ANDROID_ALLOW_LOCAL === "true") {
  const config = JSON.parse(fs.readFileSync(path.join(root, "android/app/src/main/assets/capacitor.config.json"), "utf8"));
  let url;
  try { url = new URL(config.server?.url); } catch { throw new Error("Android server URL is missing or invalid. Refusing to package the local placeholder."); }
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("Android server URL must use HTTP or HTTPS.");
  if (url.username || url.password || url.search || url.hash) throw new Error("Android server URL must not contain credentials, query parameters or a fragment.");
  if (!allowLocal && (url.protocol !== "https:" || /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[::1\])/.test(url.hostname))) {
    throw new Error("Android builds require a public HTTPS server. For deliberate local development only, set NEEDIT_ANDROID_ALLOW_LOCAL=true.");
  }
  console.log("Verified Android server configuration; login requests use the loaded website's origin.");
}
