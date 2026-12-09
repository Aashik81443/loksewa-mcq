import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content");
const read = f => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
const pad = n => String(n).padStart(3, "0");

marked.setOptions({ gfm: true, breaks: false });
// strip leftover PDF-only markup and render
export const mdToHtml = md => marked.parse(String(md || "").replace(/<div class='meta'>[\s\S]*?<\/div>/g, ""));

export function getIndex() { return read("index.json"); }
export function getGuide() { return read("guide.json"); }
export function getDay(day) {
  const f = `day${pad(day)}.json`;
  if (!fs.existsSync(path.join(DIR, f))) return null;
  const d = read(f);
  return {
    ...d,
    notesHtml: d.notes ? mdToHtml(d.notes) : "",
    written: d.written ? { q: d.written.q, qHtml: mdToHtml(d.written.q), outlineHtml: mdToHtml(d.written.outline) } : null,
  };
}
