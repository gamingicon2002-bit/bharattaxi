// Renders every indexable route to static HTML (SEO + fast first paint),
// injects per-page <head> tags, inlines CSS and writes sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(process.argv[2] || ".");
const dist = path.join(root, "dist");
const SITE_URL = "https://bharattaxiservice.com";

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, indexablePaths } = await import(pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href);

// Inline the single CSS bundle to remove the render-blocking request.
let tpl = template.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => {
  const css = fs.readFileSync(path.join(dist, href), "utf8");
  return `<style>${css}</style>`;
});

// Preload the latin display font and the hero image.
const assets = fs.readdirSync(path.join(dist, "assets"));
const font = assets.find((f) => /plus-jakarta-sans-latin-wght-normal.*\.woff2$/.test(f));
const preloadFont = font ? `<link rel="preload" as="font" type="font/woff2" href="/assets/${font}" crossorigin />` : "";
const preloadHero =
  `<link rel="preload" as="image" type="image/webp" fetchpriority="high" ` +
  `imagesrcset="/img/hero-640.webp 640w, /img/hero-1024.webp 1024w, /img/hero-1600.webp 1600w" imagesizes="100vw" />`;

const write = (urlPath, html) => {
  const out = urlPath === "/" ? path.join(dist, "index.html") : path.join(dist, urlPath.slice(1), "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
};

const build = (url) => {
  const { html, head } = render(url);
  return tpl
    .replace("<!--app-head-->", head)
    .replace("<!--app-preload-->", [preloadFont, url === "/" ? preloadHero : ""].filter(Boolean).join("\n    "))
    .replace("<!--app-html-->", html);
};

for (const url of [...indexablePaths, "/photo-credits"]) {
  write(url, build(url));
  console.log("prerendered", url);
}
// Old URL → new URL (fallback for hosts that ignore vercel.json / _redirects)
const moved = { "/urbania-on-rent-chandigarh": "/urbania-on-rent-in-chandigarh" };
for (const [from, to] of Object.entries(moved)) {
  write(
    from,
    `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>Moved</title>` +
      `<link rel="canonical" href="${SITE_URL}${to}"><meta name="robots" content="noindex">` +
      `<meta http-equiv="refresh" content="0; url=${to}"></head>` +
      `<body><a href="${to}">This page has moved</a></body></html>`,
  );
}
// 404 page for hosts that serve it (Netlify, Vercel, GitHub Pages)
fs.writeFileSync(path.join(dist, "404.html"), build("/__not-found__"));

const today = new Date().toISOString().slice(0, 10);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  indexablePaths
    .map((p) => {
      const pri = p === "/" ? "1.0" : p === "/terms" || p === "/privacy" ? "0.3" : "0.9";
      return `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod><priority>${pri}</priority></url>`;
    })
    .join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log("sitemap.xml written");
