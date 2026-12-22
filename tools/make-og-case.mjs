// Imagen de vista previa (1200×630) de un caso completo. Uso: node tools/make-og-case.mjs glosa
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { iconSvg } from './icons.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const id = process.argv[2];
const item = (await import(pathToFileURL(resolve(root, `src/content/cases/${id}.js`)))).default;
const shot = readFileSync(resolve(root, `public/assets/projects/${id}/${process.argv[3] ?? '1.webp'}`)).toString('base64');
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.setContent(`<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@800&display=swap" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;overflow:hidden;background:#5b21b6;color:#fff;font:800 28px Nunito,sans-serif;position:relative}
.t{position:absolute;left:64px;top:60px;width:560px}.n{display:flex;align-items:center;gap:20px;font:400 46px 'Lilita One'}.n svg{width:92px;height:92px}
h1{font:400 58px/1.06 'Lilita One';margin:34px 0 0;text-wrap:balance}.a{position:absolute;left:64px;bottom:56px;color:#fbe1ea}
img{position:absolute;left:672px;top:92px;height:446px;min-width:600px;object-fit:cover;object-position:top;border-radius:22px;border:3px solid #fbe1ea;box-shadow:0 10px 0 #3b0f80}</style>
<div class="t"><div class="n">${iconSvg(id)}<span>${id[0].toUpperCase()}${id.slice(1)}</span></div><h1>${item.title.es}</h1></div>
<div class="a">Christian Espinoza · Desarrollador</div><img src="data:image/webp;base64,${shot}">`, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const png = await page.screenshot();
await browser.close();
await sharp(png).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(resolve(root, `public/og-${id}.png`));
console.log(`public/og-${id}.png listo`);
