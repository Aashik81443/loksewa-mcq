// Copies the static export (web/out) to the repository root, which GitHub Pages serves.
import fs from "node:fs";
import path from "node:path";
const web = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const root = path.resolve(web, "..");
const out = path.join(web, "out");
if (!fs.existsSync(out)) { console.error("Run `npm run build` first."); process.exit(1); }
const keep = new Set([".git", "web", "README.md", ".gitignore", ".nojekyll"]);
for (const f of fs.readdirSync(root)) if (!keep.has(f)) fs.rmSync(path.join(root, f), { recursive: true, force: true });
fs.cpSync(out, root, { recursive: true });
fs.writeFileSync(path.join(root, ".nojekyll"), "");
console.log("Deployed web/out to the repository root.");
