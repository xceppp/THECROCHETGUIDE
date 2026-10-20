import fs from "fs";
import path from "path";

const dir = "src/content/posts";
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
for (const f of files) {
  const raw = fs.readFileSync(path.join(dir, f), "utf8");
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const block = fm ? fm[1] : "";
  const g = (k) => {
    const m = block.match(new RegExp("^" + k + ":\\s*(.*)$", "m"));
    return m ? m[1].replace(/^"|"$/g, "") : "";
  };
  console.log(
    [f.replace(/\.md$/, ""), g("draft") || "false", g("category"), g("pubDate"), g("title")].join(" | "),
  );
}
