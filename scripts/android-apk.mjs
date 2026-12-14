import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { verifyAndroidServer } from "./verify-android-server.mjs";

const root = process.cwd();
const isWindows = process.platform === "win32";

function javaBinary(home) {
  return path.join(home, "bin", isWindows ? "java.exe" : "java");
}

function javaHome() {
  const current = process.env.JAVA_HOME;
  if (current && fs.existsSync(javaBinary(current))) return current;
  const base = path.join(os.homedir(), "android-build");
  if (!fs.existsSync(base)) return "";
  const match = fs.readdirSync(base).find((name) => {
    const home = path.join(base, name);
    return name.startsWith("jdk-") && fs.existsSync(javaBinary(home));
  });
  return match ? path.join(base, match) : "";
}

function androidHome() {
  for (const key of ["ANDROID_HOME", "ANDROID_SDK_ROOT"]) {
    if (process.env[key] && fs.existsSync(process.env[key])) return process.env[key];
  }
  const candidate = path.join(os.homedir(), "android-build", "sdk");
  return fs.existsSync(path.join(candidate, "platforms")) ? candidate : "";
}

function run(command, args, options) {
  const result = spawnSync(command, args, { stdio: "inherit", ...options });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed`);
  }
}

const java = javaHome();
const sdk = androidHome();
if (!java) throw new Error("JDK 21 was not found.");
if (!sdk) throw new Error("Android SDK was not found.");

const env = {
  ...process.env,
  JAVA_HOME: java,
  ANDROID_HOME: sdk,
  ANDROID_SDK_ROOT: sdk,
};

fs.writeFileSync(path.join(root, "android", "local.properties"), `sdk.dir=${sdk.replaceAll("\\", "/")}\n`);
run(isWindows ? "npx.cmd" : "npx", ["cap", "sync", "android"], { cwd: root, env, shell: isWindows });
verifyAndroidServer(root);

const gradlew = path.join(root, "android", isWindows ? "gradlew.bat" : "gradlew");
run(gradlew, ["assembleDebug"], { cwd: path.join(root, "android"), env, shell: isWindows });

const built = path.join(root, "android", "app", "build", "outputs", "apk", "debug", "app-debug.apk");
const releaseDir = path.join(root, "release");
fs.mkdirSync(releaseDir, { recursive: true });
const output = path.join(releaseDir, "NEEDIT-1.0.0-debug.apk");
fs.copyFileSync(built, output);
console.log(`\nDebug APK successfully built and ready for device installation: ${output}\n`);
