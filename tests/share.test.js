import { test, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import es from '../src/content/es.js';

test('desarrollador.html se comparte como desarrollador y abre esa vista', () => {
  const html = readFileSync(join(process.cwd(), 'desarrollador.html'), 'utf8');
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const og = (name) => doc.querySelector(`meta[property="og:${name}"]`).content;
  expect(doc.title).toBe(es['meta.developer.title']);
  expect(og('title')).toBe(es['meta.developer.title']);
  expect(og('description')).toBe(es['meta.developer.description']);
  expect(og('url')).toBe('https://christianivandev.github.io/desarrollador.html');
  expect(existsSync(join(process.cwd(), 'public', og('image').split('/').pop()))).toBe(true);
  expect(doc.querySelector('body a').getAttribute('href')).toBe('./?view=developer');
});
