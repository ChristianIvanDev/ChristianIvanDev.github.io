import { h, externalLink } from './dom.js';
import { t, pick } from '../i18n.js';
import { CLASS_FLOW, COMPARE, ROBLOX_SAFETY } from '../content/trust.js';
import { CONTACT } from './contact.js';
import { sectionHead } from './shared.js';

/** «Así es una clase»: la hora dividida en bloques, con una barra proporcional a los minutos. */
export function renderClassFlow(lang) {
  let start = 0;
  const blocks = CLASS_FLOW.map((b, i) => {
    const from = start;
    start += b.minutes;
    return { ...b, i, from, to: start };
  });
  return h('section', { class: 'section', id: 'class-flow', 'data-section': 'class-flow', 'data-reveal': '', 'aria-labelledby': 'class-flow-title' },
    sectionHead(lang, { id: 'class-flow-title', titleKey: 'flow.title', leadKey: 'flow.lead' }),
    h('div', { class: 'flow__bar', 'aria-hidden': 'true' },
      blocks.map((b) => h('span', { class: `flow__seg flow__seg--${b.i + 1}`, style: `flex-grow: ${b.minutes}` }, `${b.minutes}′`)),
    ),
    h('ol', { class: 'bento flow__list' },
      blocks.map((b) =>
        h('li', { class: `card flow__card flow__card--${b.i + 1}`, 'data-reveal-item': '' },
          h('p', { class: 'flow__time' }, t(lang, 'flow.range').replace('{from}', String(b.from)).replace('{to}', String(b.to))),
          h('h3', { class: 'card__title' }, pick(b.title, lang)),
          h('p', {}, pick(b.text, lang)),
        ),
      ),
    ),
  );
}

/** Comparación con otras formas de aprender, con cuándo conviene cada una. */
export function renderCompare(lang) {
  const [mine] = COMPARE.columns;
  return h('section', { class: 'section', id: 'compare', 'data-section': 'compare', 'data-reveal': '', 'aria-labelledby': 'compare-title' },
    sectionHead(lang, { id: 'compare-title', titleKey: 'compare.title', leadKey: 'compare.lead' }),
    h('div', { class: 'card compare', tabindex: '0', role: 'region', 'aria-labelledby': 'compare-title' },
      h('table', { class: 'compare__table' },
        h('thead', {},
          h('tr', {},
            h('td', {}),
            COMPARE.columns.map((c) => h('th', { scope: 'col', class: c.id === mine.id ? 'compare__mine' : null }, pick(c.title, lang))),
          ),
        ),
        h('tbody', {},
          COMPARE.rows.map((r) =>
            h('tr', {},
              h('th', { scope: 'row' }, pick(r.label, lang)),
              r.cells.map((cell, i) => h('td', { class: i === 0 ? 'compare__mine' : null }, pick(cell, lang))),
            ),
          ),
          h('tr', { class: 'compare__fit' },
            h('th', { scope: 'row' }, t(lang, 'compare.fit')),
            COMPARE.fit.map((f, i) => h('td', { class: i === 0 ? 'compare__mine' : null }, pick(f, lang))),
          ),
        ),
      ),
    ),
  );
}

/** «Horarios disponibles»: la agenda de Google Calendar dentro de la página. */
export function renderAvailability(lang, { embed = CONTACT.bookingEmbed, booking = CONTACT.booking } = {}) {
  if (!embed) return null;
  const newTab = t(lang, 'project.link.newtab');
  return h('section', { class: 'section', id: 'availability', 'data-section': 'availability', 'aria-labelledby': 'availability-title' },
    sectionHead(lang, { id: 'availability-title', titleKey: 'availability.title', leadKey: 'availability.lead' }),
    h('div', { class: 'card availability' },
      h('iframe', {
        class: 'availability__frame',
        src: embed,
        title: t(lang, 'availability.frame'),
        loading: 'lazy',
      }),
    ),
    h('p', { class: 'availability__note' },
      t(lang, 'availability.note'), ' ',
      booking ? externalLink(booking, t(lang, 'availability.open'), newTab, { class: 'text-link' }) : null,
    ),
  );
}

/** Guía para papás: cómo dejar Roblox seguro en seis pasos. */
export function renderRobloxSafety(lang) {
  const newTab = t(lang, 'project.link.newtab');
  return h('section', { class: 'section', id: 'roblox-safety', 'data-section': 'roblox-safety', 'data-reveal': '', 'aria-labelledby': 'roblox-safety-title' },
    sectionHead(lang, { id: 'roblox-safety-title', titleKey: 'safety.title', leadKey: 'safety.lead' }),
    h('ol', { class: 'bento safety__list' },
      ROBLOX_SAFETY.steps.map((s, i) =>
        h('li', { class: 'card span-2 safety__card', 'data-reveal-item': '' },
          h('span', { class: 'safety__num', 'aria-hidden': 'true' }, String(i + 1)),
          h('h3', { class: 'card__title' }, pick(s.title, lang)),
          h('p', {}, pick(s.text, lang)),
        ),
      ),
    ),
    h('aside', { class: 'card card--pink safety__class', 'aria-labelledby': 'safety-class-title' },
      h('h3', { class: 'card__title', id: 'safety-class-title' }, t(lang, 'safety.class.title')),
      h('p', {}, t(lang, 'safety.class.text')),
      h('p', { class: 'safety__source' },
        t(lang, 'safety.checked'), ' ',
        externalLink(ROBLOX_SAFETY.officialUrl, t(lang, 'safety.official'), newTab, { class: 'text-link' }),
      ),
    ),
  );
}
