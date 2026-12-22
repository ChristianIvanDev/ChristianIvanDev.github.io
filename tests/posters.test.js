import { test, expect, vi } from 'vitest';
import { initPosters } from '../src/posters.js';
import { renderVideos } from '../src/render/proof.js';

function fakeIO() {
  const made = [];
  class IO {
    constructor(cb) { this.cb = cb; this.disconnect = vi.fn(); this.observe = vi.fn(); made.push(this); }
  }
  return { IO, made };
}

const posters = (el) => [...el.querySelectorAll('video')].filter((v) => v.getAttribute('poster')).length;

test('las portadas de los videos esperan a que su sección se acerque', () => {
  const el = renderVideos('es');
  const total = el.querySelectorAll('video').length;
  const { IO, made } = fakeIO();
  initPosters(el, { IO });
  expect(posters(el)).toBe(0);
  expect(made[0].observe).toHaveBeenCalledWith(el);
  made[0].cb([{ isIntersecting: false }]);
  expect(posters(el)).toBe(0);
  made[0].cb([{ isIntersecting: true }]);
  expect(posters(el)).toBe(total);
  expect(made[0].disconnect).toHaveBeenCalled();
});

test('sin observador, las portadas salen de inmediato', () => {
  const el = renderVideos('es');
  initPosters(el, { IO: null });
  expect(posters(el)).toBe(el.querySelectorAll('video').length);
});
