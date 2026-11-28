import { h, externalLink } from './dom.js';
import { t, pick } from '../i18n.js';
import { STUDENT_PROJECTS } from '../content/students.js';
import { STAGES } from '../content/learning.js';
import { sectionHead } from './shared.js';

/** «Lo que han hecho mis alumnos». Sin proyectos no se muestra nada. */
export function renderStudentGallery(lang, projects = STUDENT_PROJECTS) {
  if (projects.length === 0) return null;
  const newTab = t(lang, 'project.link.newtab');
  return h('section', { class: 'section', id: 'students', 'data-section': 'students', 'data-reveal': '', 'aria-labelledby': 'students-title' },
    sectionHead(lang, { id: 'students-title', titleKey: 'gallery.title', leadKey: 'gallery.lead' }),
    h('ul', { class: 'bento gallery' },
      projects.map((p) => {
        const stage = STAGES.find((s) => s.id === p.stage);
        return h('li', { class: 'span-2', 'data-reveal-item': '' },
          h('article', { class: 'card card--flush gallery__card' },
            h('img', { class: 'gallery__img', src: p.image, alt: pick(p.alt, lang), loading: 'lazy', decoding: 'async' }),
            h('div', { class: 'gallery__body' },
              h('p', { class: 'card__label' }, t(lang, 'gallery.by').replace('{name}', p.student).replace('{age}', String(p.age)), stage ? ` · ${pick(stage.title, lang)}` : ''),
              h('h3', { class: 'card__title' }, pick(p.title, lang)),
              h('p', {}, pick(p.text, lang)),
              p.link ? externalLink(p.link, t(lang, 'gallery.open'), newTab, { class: 'text-link gallery__link' }) : null,
            ),
          ),
        );
      }),
    ),
  );
}
