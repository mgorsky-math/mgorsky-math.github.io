import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import path from "node:path";

// Package the generated previews together; iframe navigation needs no local server.
const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, "outputs/design-previews");
const destination = path.join(root, "outputs/design-review");
await mkdir(destination, { recursive: true });
const pages = {};
const navigation = `<script>document.addEventListener('click',function(event){
  const link=event.target.closest('a');if(!link)return;
  const href=link.getAttribute('href');if(!href)return;
  const parts=href.split('#');
  if(parts[0].endsWith('.html')&&!/^(https?:)?\\/\\//.test(parts[0])){
    event.preventDefault();parent.postMessage({type:'design-preview-navigation',file:parts[0],anchor:parts[1]||''},'*');
  }else if(href.startsWith('http')){link.target='_blank';link.rel='noopener noreferrer';}
});</script>`;
for (const file of await readdir(source)) {
  if (!file.endsWith(".html")) continue;
  pages[file] = (await readFile(path.join(source, file), "utf8"))
    .replaceAll('href="../../public/Maximilian-Gorsky-CV.pdf"', 'href="https://mgorsky.com/Maximilian-Gorsky-CV.pdf"')
    .replace("</body>", `${navigation}</body>`);
}
for (const [name, html] of Object.entries(pages)) {
  for (const [, target] of html.matchAll(/href="([^"#]+\.html)(?:#[^"]*)?"/g)) {
    if (!/^https?:/.test(target) && !Object.hasOwn(pages, target)) {
      throw new Error(`Broken navigation: ${name} → ${target}`);
    }
  }
}
const json = JSON.stringify(pages).replaceAll("</", "<\\/");
const output = `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Website design comparison — Maximilian Gorsky</title>
<style>html,body{margin:0;width:100%;height:100%;background:#302f30}iframe{display:block;width:100%;height:100%;border:0}</style>
</head><body><iframe title="Website design studies" id="preview"></iframe>
<script id="pages" type="application/json">${json}</script>
<script>
const pages=JSON.parse(document.getElementById('pages').textContent);
const frame=document.getElementById('preview');
function show(file,anchor){
  if(!Object.hasOwn(pages,file))return;
  frame.onload=()=>{if(anchor){const node=frame.contentDocument.getElementById(anchor);if(node)node.scrollIntoView()}else frame.contentWindow.scrollTo(0,0)};
  frame.srcdoc=pages[file];history.replaceState(null,'','#'+file+(anchor?'@'+anchor:''));
}
window.addEventListener('message',event=>{
  if(event.source!==frame.contentWindow||event.data?.type!=='design-preview-navigation')return;
  show(event.data.file,event.data.anchor);
});
const initial=location.hash.slice(1).split('@');
show(Object.hasOwn(pages,initial[0])?initial[0]:'signal.html',initial[1]);
</script></body></html>`;
await writeFile(path.join(destination, "website-designs.html"), output);
console.log(`Packaged ${Object.keys(pages).length} pages, starting with Signal.`);
