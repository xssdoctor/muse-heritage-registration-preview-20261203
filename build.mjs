import { mkdirSync, writeFileSync } from "node:fs";
import { cardCopy } from "heritage-registration-card-runtime";

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(cardCopy.title)}</title>
    <style>
      :root { color-scheme: light; font-family: Georgia, serif; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4efe4; color: #252018; }
      main { width: min(36rem, calc(100% - 3rem)); padding: 2.5rem; border: 1px solid #c8b99a; border-radius: .75rem; background: #fffdf8; }
      p { line-height: 1.65; }
    </style>
  </head>
  <body><main><h1>${escapeHtml(cardCopy.heading)}</h1><p>${escapeHtml(cardCopy.body)}</p></main></body>
</html>`;

mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("./dist/index.html", import.meta.url), html, "utf8");
console.log("built dist/index.html from the pinned registration-card runtime");
