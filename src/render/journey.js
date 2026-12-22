import { h, externalLink } from './dom.js';
import { t, pick } from '../i18n.js';
import { JOURNEY } from '../content/journey.js';
import { PROJECTS, isReleased } from '../content/projects.js';
import { sectionHead } from './shared.js';

function tool(item, lang, now) {
  const p = PROJECTS.find((x) => x.id === item.id);
  if (!p) return null;
  const inner = [
    h('img', { src: p.images[0].src, alt: '', loading: 'lazy', decoding: 'async' }),
    h('span', { class: 'tool__text' }, h('strong', {}, pick(p.title, lang)), h('span', {}, pick(item.does, lang))),
  ];
  return h('li', {}, p.link && isReleased(p, now)
    ? externalLink(p.link.href, inner, t(lang, 'project.link.newtab'), { class: 'tool' })
    : h('span', { class: 'tool' }, inner));
}

/**
 * Recorrido por la experiencia aduanal. Sin JS de movimiento es una cuadrícula de seis tarjetas;
 * journey.js le pone la clase is-live y entonces cada tramo ocupa una pantalla sobre la escena 3D.
 */
export function renderJourney(lang, now = new Date()) {
  return h('section', { class: 'section journey', id: 'journey', 'aria-labelledby': 'journey-title', 'data-sign': t(lang, 'journey.sign'), 'data-place': t(lang, 'journey.place') },
    sectionHead(lang, { id: 'journey-title', titleKey: 'journey.title', leadKey: 'journey.lead' }),
    h('a', { class: 'text-link journey__skip', href: '#best-developer' }, t(lang, 'journey.skip')),
    h('div', { class: 'journey__track' },
      h('div', { class: 'journey__stage' },
        h('div', { class: 'journey__canvas', 'aria-hidden': 'true' }),
        h('nav', { class: 'route', 'aria-label': t(lang, 'journey.route') },
          h('span', { class: 'route__line', 'aria-hidden': 'true' }, h('span', { class: 'route__fill' })),
          h('ol', {}, JOURNEY.map((s, i) => h('li', {},
            h('a', { href: `#tramo-${s.id}`, 'data-stop': String(i) }, h('span', { class: 'route__dot', 'aria-hidden': 'true' }), h('span', { class: 'route__name' }, pick(s.name, lang))))))),
      ),
      h('div', { class: 'journey__steps' }, JOURNEY.map((s, i) =>
        h('article', { class: 'tramo', id: `tramo-${s.id}`, 'data-step': String(i), 'aria-labelledby': `tramo-${s.id}-title` },
          h('div', { class: 'card tramo__card' },
            h('p', { class: 'card__label' }, `${i + 1} / ${JOURNEY.length} · ${pick(s.name, lang)}`),
            h('h3', { class: 'tramo__title', id: `tramo-${s.id}-title` }, pick(s.title, lang)),
            h('p', { class: 'tramo__text' }, pick(s.text, lang)),
            s.job
              ? h('div', { class: 'tramo__job' },
                  h('p', { class: 'tramo__period' }, `${t(lang, 'journey.job')} · ${pick(s.job.period, lang)}`),
                  h('p', { class: 'tramo__role' }, pick(s.job.role, lang)),
                  h('p', {}, s.job.org))
              : null,
            s.tools.length
              ? [h('p', { class: 'tramo__sub' }, t(lang, s.tools.length > 1 ? 'journey.tools' : 'journey.tool')),
                 h('ul', { class: 'tools' }, s.tools.map((x) => tool(x, lang, now)))]
              : null,
            s.last ? h('a', { class: 'btn btn--light tramo__cta', href: '#contact-section-developer' }, t(lang, 'journey.cta')) : null,
          )))),
    ),
  );
}
