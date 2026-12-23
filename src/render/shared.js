import { h } from './dom.js';
import { asset } from '../paths.js';
import { t, pick } from '../i18n.js';
import { PROJECTS, isReleased } from '../content/projects.js';
import { BEST, BEST_IDS } from '../content/best.js';
import { renderBestCard, renderProjectCard } from './projectCard.js';
import { CATEGORIES, TECH_FILTERS, techIds } from '../content/categories.js';

export function sectionHead(lang, { id, titleKey, leadKey }) {
  return h('div', { class: 'section__head', 'data-reveal': id.endsWith('-developer-title') || id === 'journey-title' ? '' : null },
    h('h2', { class: 'section__title', id }, t(lang, titleKey)),
    leadKey ? h('p', { class: 'section__lead' }, t(lang, leadKey)) : null,
  );
}

export function photoCard(lang) {
  return h('figure', { class: 'card card--flush photo span-2 row-2' },
    h('img', {
      src: asset('assets/photo/christian.webp'),
      alt: t(lang, 'hero.photo.alt'),
      width: 900,
      height: 1125,
      fetchpriority: 'high',
    }),
  );
}

export function sceneCard(lang, view, className) {
  return h('div', {
    class: `card card--flush scene ${className}`,
    role: 'img',
    'aria-label': t(lang, 'hero.scene.label'),
  }, h('div', { class: 'hero-3d', id: `hero-3d-${view}` }));
}

export function studentsNote(lang, view) {
  return h('aside', { class: 'card note span-6', 'aria-labelledby': `students-${view}` },
    h('h3', { class: 'note__title', id: `students-${view}` }, t(lang, 'students.title')),
    h('p', {}, t(lang, 'students.note')),
  );
}

/** Proyectos en bento: destacados grandes, el resto en tarjetas pequeñas. */
export function projectsGrid(lang, { detailed }) {
  // Las apps web son para la vista de desarrollador; la de profesor se centra en lo que aprenden los niños.
  const list = detailed ? PROJECTS : PROJECTS.filter((p) => p.group !== 'web' && !p.devOnly);
  return h('div', { class: 'bento projects' },
    list.map((p) => {
      let size;
      if (detailed) size = p.featured ? 'span-3' : 'span-3';
      else if (p.featured) size = 'span-3 row-2';
      else if (p.group === 'roblox') size = 'span-3';
      else size = 'span-2';
      if (!detailed && p.id === 'plataforma-aduanera') size = 'span-6 project--wide';
      return renderProjectCard(p, lang, { detailed, className: size });
    }),
  );
}

/** Los seis proyectos que abren la vista de desarrollador. */
export function bestProjects(lang) {
  return h('div', { class: 'bento projects' }, BEST.map((b) => renderBestCard(b, PROJECTS.find((p) => p.id === b.id), lang)));
}

/** Cuántas tarjetas enseña cada tema antes de abrirlo. */
const VISIBLE = 2;

/**
 * Las que se ven de entrada: las primeras que no están ya en «Lo mejor».
 * Si quedaría una sola escondida, se enseñan todas.
 */
export function firstOnes(items) {
  if (items.length <= VISIBLE + 1) return items;
  const fresh = items.filter((p) => !BEST_IDS.includes(p.id));
  return (fresh.length >= VISIBLE ? fresh : items).slice(0, VISIBLE);
}

/** Lo terminado va antes que lo que sigue en desarrollo; dentro de cada grupo se respeta el orden del tema. */
export function readyFirst(items, now = new Date()) {
  const ready = (p) => p.status !== 'in-dev' && isReleased(p, now);
  return [...items.filter(ready), ...items.filter((p) => !ready(p))];
}

/**
 * Vista de desarrollador: los proyectos agrupados por tema, con un filtro por tecnología arriba.
 * Cada tema enseña dos y un botón abre los demás. El filtro enseña todas las que usan esa tecnología
 * y oculta las categorías que se quedan vacías.
 */
export function projectsByCategory(lang, now = new Date()) {
  const byId = new Map(PROJECTS.map((p) => [p.id, p]));
  const sections = CATEGORIES
    .map((c) => ({ ...c, items: readyFirst(c.projects.map((id) => byId.get(id)).filter(Boolean), now) }))
    .filter((c) => c.items.length);

  const opened = new Set();
  let current = 'todas';
  const moreButton = (c) => {
    const extra = c.items.length - firstOnes(c.items).length;
    if (!extra) return null;
    return h('button', { type: 'button', class: 'btn btn--light category__more', 'data-more': c.id, 'aria-describedby': `cat-${c.id}`, onClick: (e) => {
      if (!opened.delete(c.id)) opened.add(c.id);
      choose(current);
      // Al cerrar, el botón sube con la página: se lleva la vista para no dejar a nadie perdido
      if (!opened.has(c.id)) e.currentTarget.scrollIntoView?.({ block: 'center' });
    } });
  };

  const groups = sections.map((c) => h('section', { class: 'category', 'data-category': c.id, 'aria-labelledby': `cat-${c.id}` },
    h('div', { class: 'category__head', 'data-reveal': '' },
      h('h3', { class: 'category__title', id: `cat-${c.id}` }, pick(c.title, lang),
        h('span', { class: 'category__count' }, String(c.items.length))),
      h('p', { class: 'category__lead' }, pick(c.lead, lang)),
    ),
    h('div', { class: 'bento projects' }, c.items.map((p) => {
      const card = renderProjectCard(p, lang, { detailed: true, className: 'span-3', now });
      card.dataset.tech = techIds(p).join(' ');
      if (!firstOnes(c.items).includes(p)) card.dataset.extra = '';
      return card;
    })),
    moreButton(c),
  ));

  const status = h('p', { class: 'visually-hidden', role: 'status', 'aria-live': 'polite' });
  const buttons = [];
  const choose = (id, announce = true) => {
    current = id;
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.filter === id));
    let shown = 0;
    for (const g of groups) {
      let inGroup = 0;
      for (const card of g.querySelectorAll('[data-project]')) {
        const ok = id === 'todas'
          ? !('extra' in card.dataset) || opened.has(g.dataset.category)
          : card.dataset.tech.split(' ').includes(id);
        card.hidden = !ok;
        if (ok) inGroup += 1;
      }
      g.hidden = inGroup === 0;
      const more = g.querySelector('[data-more]');
      if (more) {
        const open = opened.has(g.dataset.category);
        more.hidden = id !== 'todas';
        more.setAttribute('aria-expanded', String(open));
        more.textContent = open ? t(lang, 'projects.less') : t(lang, 'projects.more').replace('{n}', String(g.querySelectorAll('[data-extra]').length));
      }
      shown += inGroup;
    }
    if (announce) status.textContent = t(lang, 'projects.filter.count').replace('{n}', String(shown));
  };
  const button = (id, label) => {
    const b = h('button', { type: 'button', class: 'filter', 'data-filter': id, 'aria-pressed': String(id === 'todas'), onClick: () => choose(id) }, label);
    buttons.push(b);
    return b;
  };

  const root = h('div', { class: 'categories' },
    h('div', { class: 'filters', role: 'group', 'aria-label': t(lang, 'projects.filter.label') },
      h('span', { class: 'filters__label' }, t(lang, 'projects.filter.label')),
      button('todas', t(lang, 'projects.filter.all')),
      TECH_FILTERS.map((f) => button(f.id, f.label)),
    ),
    status,
    groups,
  );
  choose('todas', false);
  return root;
}
