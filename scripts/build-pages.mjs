import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import worker from "../worker/index.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public");

async function readRoute(route) {
  const response = await worker.fetch(new Request(`https://pocket-balance.local${route}`));
  if (!response.ok) throw new Error(`Failed to build ${route}: ${response.status}`);
  return response.text();
}

await mkdir(output, { recursive: true });

const html = (await readRoute("/"))
  .replace('href="/manifest.webmanifest"', 'href="./manifest.webmanifest"')
  .replace('href="/icon.svg"', 'href="./icon.svg"')
  .replace("register('/sw.js')", "register('./sw.js')");

const manifest = JSON.parse(await readRoute("/manifest.webmanifest"));
manifest.start_url = "./";
manifest.scope = "./";
manifest.icons = manifest.icons.map((item) => ({ ...item, src: "./icon.svg" }));

const serviceWorker = (await readRoute("/sw.js")).replace(
  "['/','/manifest.webmanifest','/icon.svg']",
  "['./','./index.html','./manifest.webmanifest','./icon.svg']",
);

await Promise.all([
  writeFile(path.join(output, "index.html"), html),
  writeFile(path.join(output, "manifest.webmanifest"), JSON.stringify(manifest, null, 2)),
  writeFile(path.join(output, "sw.js"), serviceWorker),
  writeFile(path.join(output, "icon.svg"), await readRoute("/icon.svg")),
  writeFile(path.join(output, ".nojekyll"), ""),
]);

console.log(`GitHub Pages build created in ${output}`);
