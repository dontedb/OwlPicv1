import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const appDir = resolve(scriptDir, "..");
const repoRoot = resolve(appDir, "..");
const webDir = join(appDir, "www");

const excluded = new Set([
  ".git",
  ".github",
  "mobile-app",
  "node_modules",
  "www",
  ".DS_Store"
]);

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });

for (const entry of await readdir(repoRoot, { withFileTypes: true })) {
  if (excluded.has(entry.name)) continue;
  await cp(join(repoRoot, entry.name), join(webDir, entry.name), {
    recursive: true,
    force: true,
    filter: (source) => !source.split(/[\\/]/).some(part =>
      part === ".git" || part === "node_modules" || part === "mobile-app"
    )
  });
}

console.log("OWL PIC web files prepared for Capacitor in mobile-app/www.");
