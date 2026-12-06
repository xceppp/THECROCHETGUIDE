// Checks every root-relative href and src in the built site against dist/.
// Run after `npm run build`: node scripts/check-dist-links.mjs
import fs from "node:fs";
import path from "node:path";

const dist = "dist";
const pages = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) pages.push(full);
  }
};
walk(dist);

const exists = (url) => {
  const clean = decodeURI(url.split(/[?#]/)[0]);
  const target = path.join(dist, clean);
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  return fs.existsSync(path.join(target, "index.html"));
};

const missing = new Map();
for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  for (const m of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const url = m[1];
    if (exists(url)) continue;
    const from = "/" + path.relative(dist, page).replace(/\\/g, "/").replace(/index\.html$/, "");
    if (!missing.has(url)) missing.set(url, new Set());
    missing.get(url).add(from);
  }
}

console.log(`pages scanned ${pages.length}, missing targets ${missing.size}`);
for (const [url, from] of [...missing].sort()) {
  const list = [...from];
  console.log(`  ${url}  <- ${list.slice(0, 3).join(", ")}${list.length > 3 ? ` (+${list.length - 3})` : ""}`);
}
process.exitCode = missing.size ? 1 : 0;
