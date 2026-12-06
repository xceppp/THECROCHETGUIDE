import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { readdirSync, readFileSync } from "node:fs";
import { publishedArticleSlugs } from "./src/data/premiumPatterns.ts";
import {
  CHRISTMAS_GIFT_CLUSTER,
  CHRISTMAS_SITEMAP_PRIORITY,
} from "./src/lib/christmasSeo.ts";

const christmasClusterSet = new Set(CHRISTMAS_GIFT_CLUSTER);

/**
 * Article slug -> last real modification day, for sitemap `lastmod`. Pages
 * that are not articles get no lastmod rather than a made-up one.
 */
const articleLastmod = Object.fromEntries(
  readdirSync("src/content/posts")
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const text = readFileSync(`src/content/posts/${file}`, "utf8");
      const field = (key) =>
        text.match(new RegExp(`^${key}:\\s*(\\S+)`, "m"))?.[1];
      return [file.replace(/\.md$/, ""), field("updatedDate") ?? field("pubDate")];
    }),
);

/**
 * Wraps every Markdown table in a positioned container so the scroll-hint
 * fade has something to anchor to. The table itself stays the scrolling
 * element — if the wrapper scrolled instead, an absolutely positioned fade
 * would scroll away with the content.
 */
function rehypeWrapTables() {
  const wrap = (node) => {
    if (!node.children) return;

    for (const child of node.children) wrap(child);

    node.children = node.children.map((child) =>
      child.type === "element" && child.tagName === "table"
        ? {
            type: "element",
            tagName: "div",
            properties: { className: ["table-scroll"] },
            children: [child],
          }
        : child,
    );
  };

  return wrap;
}

/**
 * Turns `![alt](src "caption")` into a real `<figure>` with a `<figcaption>`.
 *
 * Markdown puts a lone image inside a paragraph, and a `<figure>` is not
 * allowed inside a `<p>`, so the paragraph is replaced rather than wrapped.
 * The title attribute is removed on the way past: left in place the browser
 * shows it again as a tooltip, so the caption would read twice.
 *
 * This has to run before Astro's own image handling, which it does — user
 * rehype plugins are registered ahead of it — and that plugin finds `img`
 * nodes anywhere in the tree, so moving one into a figure does not stop it
 * being optimised.
 */
/**
 * One short label is enough to stop a drawing being read as a photograph.
 * Repeated "Concept illustration of the finished wallet" lines are dropped.
 * A caption that is only that phrase becomes "Illustration."
 */
function readerCaption(raw) {
  let text = raw.trim();
  text = text.replace(
    /^(?:concept\s+illustration|illustration)\s+of the finished wallet\.?\s*/i,
    "",
  );
  text = text.replace(/^(?:concept\s+illustration|illustration)\.\s*/i, "");
  text = text.trim();
  if (!text) return raw.trim() ? "Illustration." : "";
  if (/^(?:concept\s+)?illustration\b|^diagram\b/i.test(text)) return text;
  return `Illustration. ${text}`;
}

function textOf(node) {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  if (!node.children) return "";
  return node.children.map(textOf).join("");
}

function stripEmptyFigcaptions(node) {
  if (!node?.children) return;
  node.children = node.children.filter((child) => {
    if (child.type !== "element" || child.tagName !== "figcaption") return true;
    return textOf(child).trim() !== "";
  });
  for (const child of node.children) stripEmptyFigcaptions(child);
}

/**
 * Marks section headings, step headings, and numbered instructions so the
 * article stylesheet can give each a different size and treatment.
 */
function rehypeArticleRhythm() {
  const addClass = (node, name) => {
    const props = (node.properties ??= {});
    const current = props.className;
    const list = Array.isArray(current) ? current : current ? [current] : [];
    if (!list.includes(name)) list.push(name);
    props.className = list;
  };

  const materialsHeading =
    /material|supplies|supply list|what you need|yarn|notions|\btools\b|abbreviation/i;

  const walk = (node) => {
    if (!node?.children) return;
    for (const child of node.children) {
      if (child.type !== "element") continue;
      if (child.tagName === "h2") addClass(child, "section-head");
      if (child.tagName === "h3") {
        const label = textOf(child).trim();
        addClass(
          child,
          /^(?:Step|Stage|Paso|Etapa|Étape|Etape|Passo|Fase|Round|Ronda|Tour|Rang(?:ée)?|Giro|Vuelta)\b.*\d/i.test(
            label,
          )
            ? "step-head"
            : "subhead",
        );
      }
      walk(child);
    }

    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (child.type !== "element" || child.tagName !== "h2") continue;
      if (!materialsHeading.test(textOf(child))) continue;
      for (let j = i + 1; j < node.children.length; j++) {
        const next = node.children[j];
        if (next.type === "text" && next.value.trim() === "") continue;
        if (
          next.type === "element" &&
          (next.tagName === "ul" || next.tagName === "ol")
        ) {
          addClass(next, "materials");
        }
        break;
      }
    }
  };

  const markInstructions = (node) => {
    if (!node?.children) return;
    for (const child of node.children) {
      if (child.type !== "element") continue;
      if (child.tagName === "ol") {
        const current = child.properties?.className;
        const list = Array.isArray(current) ? current : current ? [current] : [];
        if (!list.includes("materials")) addClass(child, "instructions");
      }
      markInstructions(child);
    }
  };

  return (tree) => {
    walk(tree);
    markInstructions(tree);
  };
}

function rehypeFigures() {
  const isBlank = (node) => node.type === "text" && node.value.trim() === "";

  /**
   * Astro lazy-loads every Markdown image. That is right for all of them
   * except the first, which sits in the opening screenful and is therefore
   * what Largest Contentful Paint usually measures — and deferring the
   * element being measured is the one case where lazy loading makes the
   * score worse rather than better.
   */
  const promoteLeadImage = (node) => {
    if (!node.children) return false;

    for (const child of node.children) {
      if (child.type !== "element") continue;

      if (child.tagName === "img") {
        child.properties.loading = "eager";
        child.properties.fetchpriority = "high";
        return true;
      }

      if (promoteLeadImage(child)) return true;
    }

    return false;
  };

  const transform = (node) => {
    if (!node.children) return;

    for (const child of node.children) transform(child);

    node.children = node.children.map((child) => {
      if (child.type !== "element" || child.tagName !== "p") return child;

      const content = child.children.filter((n) => !isBlank(n));
      const [image] = content;

      if (content.length !== 1) return child;
      if (image.type !== "element" || image.tagName !== "img") return child;

      const caption = image.properties?.title;
      if (image.properties) delete image.properties.title;
      const captionText = readerCaption(
        typeof caption === "string" ? caption : "",
      );

      const children = [image];
      if (captionText) {
        children.push({
          type: "element",
          tagName: "figcaption",
          properties: {},
          children: [{ type: "text", value: captionText }],
        });
      }

      return {
        type: "element",
        tagName: "figure",
        properties: {},
        children,
      };
    });
  };

  return (tree) => {
    transform(tree);
    stripEmptyFigcaptions(tree);
    promoteLeadImage(tree);
  };
}

/**
 * Drops hidden slots into published premium-pattern articles so the offer
 * card and mid-article preview can sit on section boundaries. Other
 * articles are left untouched. Restart the dev server after changing which
 * slugs are published.
 */
/**
 * Translations keep English paths in their Markdown so a slug never has to be
 * translated. This prefixes those links with the article's own locale when a
 * page exists there, so a Spanish reader stays on Spanish pages. Paths with no
 * localized route (drafts, privacy notices, files) are left pointing at English.
 */
function rehypeLocalizeLinks() {
  const localized = new Set([
    ...readdirSync("src/content/posts")
      .filter((file) => file.endsWith(".md"))
      .filter((file) => !/^draft:\s*true/m.test(readFileSync(`src/content/posts/${file}`, "utf8")))
      .map((file) => file.replace(/\.md$/, "")),
    ...readdirSync("src/pages/[lang]", { withFileTypes: true })
      .map((entry) => entry.name.replace(/\.astro$/, ""))
      .filter((name) => !name.startsWith("[") && name !== "index"),
  ]);

  const visit = (node, locale) => {
    if (node.type === "element" && node.tagName === "a") {
      const href = node.properties?.href;
      if (typeof href === "string" && /^\/(?!\/)/.test(href)) {
        const first = href.slice(1).split(/[/?#]/)[0];
        if (first === "" || localized.has(first)) {
          node.properties.href = `/${locale}${href}`;
        }
      }
    }
    for (const child of node.children ?? []) visit(child, locale);
  };

  return (tree, file) => {
    const filepath = String(file?.path || file?.history?.[0] || "").replace(/\\/g, "/");
    const locale = filepath.match(/\/content\/i18n\/(es|fr|it)\//)?.[1];
    if (locale) visit(tree, locale);
  };
}

function rehypePremiumMounts() {
  const slugs = new Set(publishedArticleSlugs());
  const mount = (kind) => ({
    type: "element",
    tagName: "div",
    properties: { dataPremiumMount: kind, hidden: true },
    children: [],
  });

  return (tree, file) => {
    const filepath = String(file?.path || file?.history?.[0] || "").replace(
      /\\/g,
      "/",
    );
    const slug = filepath.match(/\/([^/]+)\.md$/)?.[1];
    if (!slug || !slugs.has(slug) || !Array.isArray(tree.children)) return;

    const h2s = [];
    tree.children.forEach((child, index) => {
      if (child?.type === "element" && child.tagName === "h2") h2s.push(index);
    });
    if (h2s.length === 0) return;

    const inserts = [{ index: h2s[0], kind: "top" }];
    if (h2s.length >= 4) {
      const slot = Math.min(
        h2s.length - 2,
        Math.max(1, Math.round(h2s.length * 0.48)),
      );
      inserts.push({ index: h2s[slot], kind: "preview" });
    }
    inserts.sort((a, b) => b.index - a.index);
    for (const insert of inserts) {
      tree.children.splice(insert.index, 0, mount(insert.kind));
    }
  };
}

export default defineConfig({
  site: "https://www.crochetexplained.com",
  /**
   * English stays unprefixed. Spanish / French / Italian use /es/ /fr/ /it/.
   * Spanish, French, and Italian stay noindex until a language-quality review.
   * They are also omitted from the sitemap filter below.
   */
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "fr", "it"],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  /**
   * One URL per page. Without this, Vercel serves both `/slug` and `/slug/`
   * as 200s; Google then lists the no-slash copy as "Alternate page with
   * proper canonical tag" and it looks like a failed indexation.
   */
  trailingSlash: "always",
  redirects: {
    ...Object.fromEntries(
      Array.from({ length: 20 }, (_, index) => [
        `/articles/${index + 2}/`,
        "/articles/",
      ]),
    ),
    // Consolidated into the device-case hub (see audit/REDIRECT_PLAN.csv).
    "/how-to-crochet-a-laptop-sleeve/": "/how-to-crochet-a-device-case/",
    "/how-to-crochet-a-book-sleeve/": "/how-to-crochet-a-device-case/",
    "/how-to-crochet-an-earbud-pouch/": "/how-to-crochet-a-device-case/",
    "/how-to-crochet-a-lip-balm-holder/": "/how-to-crochet-a-device-case/",
    "/how-to-crochet-a-ghost-coin-pouch/": "/how-to-crochet-a-drawstring-bag/",
    "/how-to-crochet-a-ghost-candy-bag/": "/how-to-crochet-a-drawstring-bag/",
    "/how-to-crochet-a-pumpkin-treat-bag/": "/how-to-crochet-a-drawstring-bag/",
    "/how-to-crochet-a-mini-shoulder-bag/": "/how-to-crochet-a-strap-bag/",
    "/how-to-crochet-a-phone-crossbody/": "/how-to-crochet-a-strap-bag/",
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        // Translations stay noindex until language review, so they are not
        // sitemap URLs. The lastmod date slice below is the repaired writer.
        if (/^\/(es|fr|it)\//.test(path)) return false;
        // /tools/ is the local image queue, which is noindex. The public
        // calculators are not under that path.
        if (path.includes("/tools/")) return false;
        // /christmas/ is a noindex menu; /christmas-crochet/ is the page that ranks.
        return !["/cookie-settings/", "/privacy-eu/", "/privacy-us/", "/christmas/"].some(
          (blocked) => path.includes(blocked),
        );
      },
      serialize(item) {
        const slug = new URL(item.url).pathname.replace(/^\/|\/$/g, "");
        // pubDate may include a time. Keep the calendar day or lastmod throws
        // and the whole sitemap file is skipped.
        const day = articleLastmod[slug]?.slice(0, 10);
        if (day && /^\d{4}-\d{2}-\d{2}$/.test(day)) {
          item.lastmod = new Date(`${day}T00:00:00Z`).toISOString();
        }
        // Christmas gift cluster gets crawl priority while the holiday window
        // is the live content focus on the site.
        if (CHRISTMAS_SITEMAP_PRIORITY.has(slug)) {
          item.priority = CHRISTMAS_SITEMAP_PRIORITY.get(slug);
          item.changefreq = "weekly";
        } else if (christmasClusterSet.has(slug)) {
          item.priority = 0.8;
          item.changefreq = "weekly";
        }
        return item;
      },
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeWrapTables, rehypeFigures, rehypeArticleRhythm, rehypePremiumMounts, rehypeLocalizeLinks],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
