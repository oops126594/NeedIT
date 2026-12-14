import type { CapacitorConfig } from "@capacitor/cli";
import fs from "node:fs";
import path from "node:path";

function readEnv(key: string): string {
  if (process.env[key]) return process.env[key]!.trim();
  for (const file of [".env.local", ".env"]) {
    try {
      const envPath = path.resolve(process.cwd(), file);
      if (fs.existsSync(envPath)) {
        const match = fs.readFileSync(envPath, "utf8").match(new RegExp(`^${key}=(.*)$`, "m"));
        if (match) return match[1].trim().replace(/^['"]|['"]$/g, "");
      }
    } catch {}
  }
  return "";
}

const envCapacitorUrl = readEnv("CAPACITOR_SERVER_URL");
const envAppUrl = readEnv("APP_URL");
const serverUrl = (
  envCapacitorUrl ||
  (envAppUrl && !envAppUrl.includes("localhost") && !envAppUrl.includes("127.0.0.1") ? envAppUrl : "") ||
  "https://need-it-iota.vercel.app"
).trim().replace(/\/$/, "");

const isHttp = serverUrl.startsWith("http://");
const isHttps = serverUrl.startsWith("https://");

const config: CapacitorConfig = {
  appId: "app.needit.android",
  appName: "NEEDIT",
  webDir: "mobile",
  android: {
    allowMixedContent: isHttp,
  },
  ...(serverUrl
    ? {
        server: {
          url: serverUrl,
          cleartext: isHttp,
          ...(isHttps ? { androidScheme: "https" } : {}),
        },
      }
    : {}),
};

export default config;
