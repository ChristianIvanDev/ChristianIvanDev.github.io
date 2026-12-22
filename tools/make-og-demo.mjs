// Vista previa (1200×630) de una demo: su icono, su color y una captura real. La guarda en public/og.png del proyecto.
// Uso: node tools/make-og-demo.mjs D:/Proyectos/folio D:/Proyectos/turno/demo ...
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = { patio: 'docs/portada-claro.png' };

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (rgb) => rgb.map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
/** El color del icono, oscurecido hasta que el texto blanco se lea bien encima. */
function backdrop(svg) {
  let hex = (svg.match(/fill="(#[0-9a-f]{3,6})"/i) ?? [, '#5b21b6'])[1];
  if (hex.length === 4) hex = `#${[...hex.slice(1)].map((c) => c + c).join('')}`;
  let rgb = channels(hex);
  while (1.05 / (luminance(rgb) + 0.05) < 7) rgb = rgb.map((c) => c * 0.94);
  return `rgb(${rgb.map(Math.round).join(',')})`;
}

const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });

for (const arg of process.argv.slice(2)) {
  const dir = resolve(arg);
  const id = basename(dir) === 'demo' ? basename(dirname(dir)) : basename(dir);
  const svg = readFileSync(resolve(dir, 'public/favicon.svg'), 'utf8').replace(/<\?xml.*?\?>/, '');
  const [name, tagline] = readFileSync(resolve(dir, 'index.html'), 'utf8').match(/<title>([^<]+)/)[1].split(' · ');
  const file = SHOTS[id] ? resolve(dir, SHOTS[id]) : resolve(root, `public/assets/projects/${id}/1.webp`);
  if (!existsSync(file)) throw new Error(`Falta la captura de ${id}`);
  const shot = (await sharp(file).png().toBuffer()).toString('base64');
  await page.setContent(`<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@800&display=swap" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;overflow:hidden;background:${backdrop(svg)};color:#fff;font:800 28px Nunito,sans-serif;position:relative}
.t{position:absolute;left:64px;top:60px;width:540px}.n{display:flex;align-items:center;gap:20px;font:400 50px 'Lilita One'}.n svg{width:92px;height:92px;border-radius:22px;box-shadow:0 0 0 3px rgb(255 255 255/.28)}
h1{font:400 50px/1.1 'Lilita One';margin:36px 0 0;text-wrap:balance}.a{position:absolute;left:64px;bottom:52px;opacity:.88}
img{position:absolute;left:652px;top:92px;width:640px;height:446px;object-fit:cover;object-position:left top;border-radius:22px;border:3px solid rgb(255 255 255/.85);box-shadow:0 10px 0 rgb(0 0 0/.3)}</style>
<div class="t"><div class="n">${svg}<span>${name}</span></div><h1>${tagline}</h1></div><div class="a">Christian Espinoza</div><img src="data:image/png;base64,${shot}">`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const bottom = await page.evaluate(() => document.querySelector('.t').getBoundingClientRect().bottom);
  if (bottom > 530) console.warn(`${id}: el texto llega hasta ${Math.round(bottom)} px`);
  await sharp(await page.screenshot()).png({ compressionLevel: 9, palette: true, quality: 88 }).toFile(resolve(dir, 'public/og.png'));
  console.log(`${id} listo`);
}
await browser.close();
