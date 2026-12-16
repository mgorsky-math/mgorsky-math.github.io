import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import path from "node:path";

// Run after the static build. Creates previews that open without a local server.
const root = path.resolve(import.meta.dirname, "..");
const destination = path.join(root, "outputs/design-previews");
await mkdir(destination, { recursive: true });
const routes = {
  "/": "current.html",
  "/activities": "current-activities.html",
  "/designs": "index.html",
  ...Object.fromEntries(["chalk", "folio", "signal"].flatMap(design => [
    [`/designs/${design}`, `${design}.html`],
    [`/designs/${design}/activities`, `${design}-activities.html`],
  ])),
};
for (const [route, filename] of Object.entries(routes)) {
  let html = await readFile(path.join(root, "out", route, "index.html"), "utf8");
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  html = html.replace(/<link\b[^>]*>/g, tag => /rel="(?:preload|modulepreload)"/.test(tag) ? "" : tag);
  const sheets = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)];
  for (const [tag] of sheets) {
    const href = tag.match(/href="([^"]+)"/)[1];
    const css = (await readFile(path.join(root, "out", href), "utf8"))
      .replaceAll('url("/fonts/', 'url("../../public/fonts/')
      .replaceAll("url(/fonts/", "url(../../public/fonts/")
      .replaceAll('url("/images/', 'url("../../public/images/')
      .replaceAll("url(/images/", "url(../../public/images/");
    html = html.replace(tag, `<style>${css}</style>`);
  }
  html = html.replace(/(href|src)="(\/[^"#]*)(#[^"]*)?"/g, (match, attr, url, hash = "") => {
    const localRoute = url.replace(/\/$/, "") || "/";
    if (attr === "href" && routes[localRoute]) return `href="${routes[localRoute]}${hash}"`;
    if (/^\/(images|fonts)\//.test(url) || url.endsWith(".pdf") || url === "/favicon.svg") return `${attr}="../../public${url}${hash}"`;
    return match;
  });
  // Embed visual assets so previews also work in a file preview pane.
  for (const [folder, mime] of [["fonts", "font/otf"], ["images", null]]) {
    for (const asset of await readdir(path.join(root, "public", folder))) {
      const reference = `../../public/${folder}/${asset}`;
      if (!html.includes(reference)) continue;
      const type = mime || ({ ".avif": "image/avif", ".svg": "image/svg+xml", ".png": "image/png" }[path.extname(asset)] || "image/jpeg");
      const bytes = await readFile(path.join(root, "public", folder, asset));
      html = html.replaceAll(reference, `data:${type};base64,${bytes.toString("base64")}`);
    }
  }
  await writeFile(path.join(destination, filename), html);
}
console.log(`Created ${Object.keys(routes).length} browser-ready previews in ${destination}`);
