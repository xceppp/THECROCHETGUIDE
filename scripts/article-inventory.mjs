import fs from "node:fs";

const dir = "src/content/posts";
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".md"))) {
  const raw = fs.readFileSync(`${dir}/${f}`, "utf8");
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1];
  const body = raw.replace(/^---[\s\S]*?---/, "");
  const g = (k) => {
    const m = fm.match(new RegExp("^" + k + ":\\s*(.+)$", "m"));
    return m ? m[1].replace(/["']/g, "") : "";
  };
  if (g("draft") === "true") continue;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const imgs = (body.match(/!\[/g) || []).length;
  const diags = (body.match(/\/diagrams\//g) || []).length;
  const steps = (body.match(/^#{2,3} Step /gm) || []).length;
  console.log(
    [
      String(Math.round(words / 220)).padStart(2),
      String(imgs).padStart(2) + "img",
      String(diags).padStart(2) + "svg",
      String(steps).padStart(2) + "st",
      g("howTo").padEnd(5),
      g("pubDate"),
      g("category"),
      f,
    ].join(" "),
  );
}
