import { h } from './dom.js';
import { asset } from '../paths.js';
import { t, pick } from '../i18n.js';
import { PROJECTS } from '../content/projects.js';
import { renderProjectCard } from './projectCard.js';
import { CATEGORIES, TECH_FILTERS, techIds } from '../content/categories.js';

export function sectionHead(lang, { id, titleKey, leadKey }) {
  return h('div', { class: 'section__head' },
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
  const list = detailed ? PROJECTS : PROJECTS.filter((p) => p.group !== 'web');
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

/**
 * Vista de desarrollador: los proyectos agrupados por tema, con un filtro por tecnología arriba.
 * El filtro oculta las tarjetas que no usan esa tecnología y las categorías que se quedan vacías.
 */
export function projectsByCategory(lang) {
  const byId = new Map(PROJECTS.map((p) => [p.id, p]));
  const sections = CATEGORIES
    .map((c) => ({ ...c, items: c.projects.map((id) => byId.get(id)).filter(Boolean) }))
    .filter((c) => c.items.length);

  const groups = sections.map((c) => h('section', { class: 'category', 'data-category': c.id, 'aria-labelledby': `cat-${c.id}` },
    h('div', { class: 'category__head' },
      h('h3', { class: 'category__title', id: `cat-${c.id}` }, pick(c.title, lang),
        h('span', { class: 'category__count' }, String(c.items.length))),
      h('p', { class: 'category__lead' }, pick(c.lead, lang)),
    ),
    h('div', { class: 'bento projects' }, c.items.map((p) => {
      const card = renderProjectCard(p, lang, { detailed: true, className: 'span-3' });
      card.dataset.tech = techIds(p).join(' ');
      return card;
    })),
  ));

  const status = h('p', { class: 'visually-hidden', role: 'status', 'aria-live': 'polite' });
  const buttons = [];
  const choose = (id) => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.filter === id));
    let shown = 0;
    for (const g of groups) {
      let inGroup = 0;
      for (const card of g.querySelectorAll('[data-project]')) {
        const ok = id === 'todas' || card.dataset.tech.split(' ').includes(id);
        card.hidden = !ok;
        if (ok) inGroup += 1;
      }
      g.hidden = inGroup === 0;
      shown += inGroup;
    }
    status.textContent = t(lang, 'projects.filter.count').replace('{n}', String(shown));
  };
  const button = (id, label) => {
    const b = h('button', { type: 'button', class: 'filter', 'data-filter': id, 'aria-pressed': String(id === 'todas'), onClick: () => choose(id) }, label);
    buttons.push(b);
    return b;
  };

  return h('div', { class: 'categories' },
    h('div', { class: 'filters', role: 'group', 'aria-label': t(lang, 'projects.filter.label') },
      h('span', { class: 'filters__label' }, t(lang, 'projects.filter.label')),
      button('todas', t(lang, 'projects.filter.all')),
      TECH_FILTERS.map((f) => button(f.id, f.label)),
    ),
    status,
    groups,
  );
}
