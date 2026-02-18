import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';

const FIGMA_TOKEN = process.env.FIGMA_TOKEN;
const FILE_KEY = process.env.FIGMA_FILE_KEY;

// Сюда вписываешь Node IDs фреймов/иконок, которые хочешь экспортировать.
// Node ID берётся в Figma: Right click on layer → Copy/Paste as → Copy link (или Dev mode) / либо plugins для получения id.
const EXPORT = {
  svg: [
    // '123:456',
  ],
  png: [
    // '789:101',
  ],
};

if (!FIGMA_TOKEN || !FILE_KEY) {
  console.error('Missing FIGMA_TOKEN or FIGMA_FILE_KEY in .env');
  process.exit(1);
}

const outDir = path.resolve('assets');
const svgDir = path.join(outDir, 'svg');
const pngDir = path.join(outDir, 'png');
fs.mkdirSync(svgDir, { recursive: true });
fs.mkdirSync(pngDir, { recursive: true });

async function figmaGet(url) {
  const res = await fetch(url, {
    headers: { 'X-Figma-Token': FIGMA_TOKEN },
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(Figma API error ${res.status}: ${txt});
  }
  return res.json();
}

async function download(url, filepath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(Download failed ${res.status}: ${url});
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(filepath, buf);
}

function sanitize(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\-_]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');
}

async function getNodeNames(nodeIds) {
  if (!nodeIds.length) return {};
  const ids = encodeURIComponent(nodeIds.join(','));
  const data = await figmaGet(https://api.figma.com/v1/files/${FILE_KEY}/nodes?ids=${ids});

  const map = {};
  for (const id of nodeIds) {
    const node = data.nodes?.[id]?.document;
    map[id] = node?.name ? sanitize(node.name) : id.replace(':', '_');
  }
  return map;
}

async function exportImages(format, nodeIds, scale = 1) {
  if (!nodeIds.length) return;
  const ids = encodeURIComponent(nodeIds.join(','));
  const url = https://api.figma.com/v1/images/${FILE_KEY}?ids=${ids}&format=${format}&scale=${scale};
  const data = await figmaGet(url);
  return data.images || {};
}

async function run() {
  const svgNames = await getNodeNames(EXPORT.svg);
  const pngNames = await getNodeNames(EXPORT.png);

  const svgImages = await exportImages('svg', EXPORT.svg, 1);
  const pngImages = await exportImages('png', EXPORT.png, 2);

  // SVG
  for (const [id, imgUrl] of Object.entries(svgImages)) {
    if (!imgUrl) continue;
    const name = svgNames[id] || id.replace(':', '_');
    const file = path.join(svgDir, ${name}.svg);
    await download(imgUrl, file);
    console.log('saved', file);
  }

  // PNG
  for (const [id, imgUrl] of Object.entries(pngImages)) {
    if (!imgUrl) continue;
    const name = pngNames[id] || id.replace(':', '_');
    const file = path.join(pngDir, ${name}@2x.png);
    await download(imgUrl, file);
    console.log('saved', file);
  }

  console.log('Done ✅ assets exported.');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});