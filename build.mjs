// 把 content.md 的文字填进 index.template.html，生成 index.html
// 用法: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";

const dir = new URL(".", import.meta.url);
const read = (f) => readFileSync(new URL(f, dir), "utf8");

const sections = {};
let key = null;
const src = read("content.md").replace(/<!--[\s\S]*?-->/g, "");
for (const raw of src.split(/\r?\n/)) {
  const line = raw.trim();
  const h = line.match(/^#\s+([a-z0-9_]+)$/);
  if (h) {
    key = h[1];
    sections[key] = { lines: [], items: [] };
    continue;
  }
  if (!key || !line) continue;
  const li = line.match(/^-\s+(.*)$/);
  if (li) sections[key].items.push(li[1].trim());
  else sections[key].lines.push(line);
}

const text = (k) => (sections[k]?.lines || []).join("\n");
const items = (k) => sections[k]?.items || [];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const vars = {};
for (const k of Object.keys(sections)) {
  if (k === "feature_cards") {
    vars[k] = items(k).map((x) => {
      const [title, desc] = x.split("|").map((s) => s.trim());
      return `<div class="card">\n          <h3>${title}</h3>\n          <p>${desc}</p>\n        </div>`;
    }).join("\n        ");
  } else if (k === "privacy_items") {
    vars[k] = items(k).map((x) => `<span>${x}</span>`).join("\n        ");
  } else if (k === "notes") {
    vars[k] = items(k).map((x) => `<li>${x}</li>`).join("\n        ");
  } else if (k.endsWith("_list")) {
    vars[k] = items(k).map((x) => `<li>${x}</li>`).join("\n            ");
  } else if (k.endsWith("_cmd")) {
    vars[k] = esc(text(k));
  } else {
    // 正文里的换行转成 <br>；属性、URL 里的换行不转义
    const keep = ["title", "description", "og_description"].includes(k) || k.endsWith("_url");
    vars[k] = keep ? text(k) : text(k).replace(/\n/g, "<br>");
  }
}

const used = new Set();
const html = read("index.template.html").replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/g, (_, k) => {
  if (!(k in vars)) throw new Error(`content.md 缺少段落: # ${k}`);
  used.add(k);
  return vars[k];
});
const unused = Object.keys(sections).filter((k) => !used.has(k));
if (unused.length) throw new Error(`这些段落没在模板里用到: ${unused.join(", ")}`);

writeFileSync(new URL("index.html", dir), html);
console.log("index.html 已生成");
