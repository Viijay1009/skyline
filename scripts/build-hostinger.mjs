// Builds the static website for Hostinger (or any Apache/LiteSpeed host with PHP) into
// dist/skyline-hostinger/ and zips it as dist/skyline-hostinger.zip.
//   npm run build:hostinger
// Upload the zip's contents into public_html. See DEPLOYMENT.md, "Hostinger (static HTML)".
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.cwd();
const out = join(root, "out");
const dist = join(root, "dist");
const site = join(dist, "skyline-hostinger");
const zip = join(dist, "skyline-hostinger.zip");

const run = (cmd, env = {}) => execSync(cmd, { stdio: "inherit", env: { ...process.env, ...env } });

rmSync(out, { recursive: true, force: true });
run("npx next build", {
  STATIC_EXPORT: "1",
  NEXT_PUBLIC_APPOINTMENT_ENDPOINT: "/api/appointment.php",
});

// On Windows, Next.js writes the router's prefetch files with backslashes, so
// "__next.doctors.$d$slug.__PAGE__.txt" lands as "__next.doctors/$d$slug/__PAGE__.txt".
// Flatten them back to the single file names the browser requests (a no-op on Linux/macOS).
function flattenSegmentFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      for (const file of readdirSync(path, { recursive: true, withFileTypes: true })) {
        if (!file.isFile()) continue;
        const rel = relative(path, join(file.parentPath, file.name)).split(sep).join(".");
        renameSync(join(file.parentPath, file.name), join(dir, `${entry.name}.${rel}`));
      }
      rmSync(path, { recursive: true, force: true });
    } else {
      flattenSegmentFiles(path);
    }
  }
}
flattenSegmentFiles(out);

rmSync(site, { recursive: true, force: true });
rmSync(zip, { force: true });
mkdirSync(dist, { recursive: true });
cpSync(out, site, { recursive: true });
cpSync(join(root, "hosting", "hostinger"), site, { recursive: true });

const required = [
  "index.html",
  "404.html",
  "about.html",
  "appointment.html",
  "doctors/dr-asvatha-v-c.html",
  "sitemap.xml",
  "robots.txt",
  ".htaccess",
  "api/.htaccess",
  "api/appointment.php",
  "api/config.php",
  "api/appointment-options.json",
  "_next/static",
  "HOW-TO-UPLOAD.txt",
];
const missing = required.filter((f) => !existsSync(join(site, f)));
if (missing.length) {
  console.error(`\nMissing from the build: ${missing.join(", ")}`);
  process.exit(1);
}

// Windows' built-in tar writes a proper zip (forward slashes, keeps dot-files); elsewhere use zip.
if (process.platform === "win32") {
  run(`"${process.env.SystemRoot}\\System32\\tar.exe" -a -c -f "${zip}" -C "${site}" .`);
} else {
  run(`cd "${site}" && zip -qr "${zip}" .`);
}
console.log(`\nStatic site: ${site}\nUpload this zip to public_html and extract it: ${zip}`);
