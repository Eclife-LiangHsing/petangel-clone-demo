import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const data = JSON.parse(await readFile('docs/research/petangel/extraction-desktop.json', 'utf8'));
await mkdir('public/images/petangel', { recursive: true });
const seen = new Map();
for (const img of data.images) {
  if (!img.src || seen.has(img.src)) continue;
  const ext = img.src.includes('.jpeg') || img.src.includes('.jpg') ? 'jpg' : 'png';
  const nameBase = (img.alt || `image-${seen.size + 1}`).replace(/[\s,，/\\:|]+/g, '-').replace(/[^\w\u4e00-\u9fff-]/g, '').slice(0,40) || `image-${seen.size + 1}`;
  const fileName = `${String(seen.size + 1).padStart(2,'0')}-${nameBase}.${ext}`;
  seen.set(img.src, `/images/petangel/${fileName}`);
  const res = await fetch(img.src);
  if (!res.ok) throw new Error(`${res.status} ${img.src}`);
  await writeFile(path.join('public/images/petangel', fileName), Buffer.from(await res.arrayBuffer()));
  console.log(fileName);
}
await writeFile('docs/research/petangel/asset-map.json', JSON.stringify(Object.fromEntries(seen), null, 2));
