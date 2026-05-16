import { writeFile, mkdir } from 'node:fs/promises';

const wsUrl = process.argv[2];
if (!wsUrl) throw new Error('Usage: node scripts/cdp-capture.mjs <wsUrl>');

const ws = new WebSocket(wsUrl);
let id = 0;
const pending = new Map();

function send(method, params = {}) {
  const msgId = ++id;
  ws.send(JSON.stringify({ id: msgId, method, params }));
  return new Promise((resolve, reject) => {
    pending.set(msgId, { resolve, reject });
  });
}

ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  }
});

await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});

await mkdir('docs/design-references/petangel', { recursive: true });
await mkdir('docs/research/petangel', { recursive: true });
await send('Page.enable');
await send('Runtime.enable');

async function setViewport(width, height, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
  });
  await send('Emulation.setVisibleSize', { width, height });
  await new Promise(r => setTimeout(r, 700));
}

async function screenshot(name, full = false) {
  let clip;
  if (full) {
    const { contentSize } = await send('Page.getLayoutMetrics');
    clip = { x: 0, y: 0, width: Math.ceil(contentSize.width), height: Math.ceil(contentSize.height), scale: 1 };
  }
  const { data } = await send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    captureBeyondViewport: full,
    ...(clip ? { clip } : {}),
  });
  await writeFile(`docs/design-references/petangel/${name}.png`, Buffer.from(data, 'base64'));
}

const extractExpr = `(() => JSON.stringify({
  url: location.href,
  title: document.title,
  viewport: {w: innerWidth, h: innerHeight},
  body: {w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight},
  meta: [...document.querySelectorAll('meta')].map(m => ({name:m.getAttribute('name'), property:m.getAttribute('property'), content:m.getAttribute('content')})).filter(m=>m.content).slice(0,80),
  links: [...document.querySelectorAll('link')].map(l => ({rel:l.rel, href:l.href, type:l.type})).filter(l=>l.href).slice(0,120),
  headings: [...document.querySelectorAll('h1,h2,h3')].map(e => ({tag:e.tagName, text:e.innerText.trim(), cls:String(e.className)})),
  nav: [...document.querySelectorAll('header a, nav a')].map(a => ({text:a.innerText.trim() || a.getAttribute('aria-label') || a.querySelector('img')?.alt || '', href:a.href})),
  images: [...document.images].map(img => ({src:img.currentSrc || img.src, alt:img.alt, w:img.naturalWidth, h:img.naturalHeight, cls:String(img.className)})),
  sections: [...document.querySelectorAll('section, main > div, [class*=section], [class*=banner], [class*=hero]')].map((e,i)=>{const r=e.getBoundingClientRect(); const cs=getComputedStyle(e); return {i, tag:e.tagName, cls:String(e.className).slice(0,180), text:e.innerText.trim().replace(/\\s+/g,' ').slice(0,900), rect:{x:Math.round(r.x), y:Math.round(r.y+scrollY), w:Math.round(r.width), h:Math.round(r.height)}, bg:cs.backgroundColor, bgImg:cs.backgroundImage, display:cs.display, position:cs.position, color:cs.color, font:cs.fontFamily}}),
  colors: [...new Set([...document.querySelectorAll('body,header,main,section,div,h1,h2,h3,p,a,button')].slice(0,900).flatMap(e=>{const cs=getComputedStyle(e); return [cs.color,cs.backgroundColor,cs.borderColor]}).filter(c=>c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent'))],
  fonts: [...new Set([...document.querySelectorAll('body,h1,h2,h3,p,a,button,span')].slice(0,700).map(e=>getComputedStyle(e).fontFamily))]
}))()`;

await setViewport(1440, 1200, false);
await screenshot('desktop-1440-full', true);
const desktop = await send('Runtime.evaluate', { expression: extractExpr, returnByValue: true });
await writeFile('docs/research/petangel/extraction-desktop.json', desktop.result.value);

await setViewport(390, 1200, true);
await screenshot('mobile-390-full', true);
const mobile = await send('Runtime.evaluate', { expression: extractExpr, returnByValue: true });
await writeFile('docs/research/petangel/extraction-mobile.json', mobile.result.value);

await send('Emulation.clearDeviceMetricsOverride');
ws.close();
console.log('captured petangel desktop/mobile screenshots and extraction JSON');
