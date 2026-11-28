import { h } from './dom.js';
import { t, pick } from '../i18n.js';
import { PATIO, activityUrl, isPatioLive } from '../content/playground.js';
import { sectionHead } from './shared.js';

/** «Pruébalo ahora»: las actividades de Patio, para que papás y alumnos jueguen desde aquí. */
export function renderPlayground(lang, now = new Date()) {
  if (!isPatioLive(now)) return null;
  return h('section', { class: 'section', id: 'playground', 'data-section': 'playground', 'data-reveal': '', 'aria-labelledby': 'playground-title' },
    sectionHead(lang, { id: 'playground-title', titleKey: 'play.title', leadKey: 'play.lead' }),
    h('ul', { class: 'bento play__grid' },
      PATIO.activities.map((a) =>
        h('li', { class: 'span-2', 'data-reveal-item': '' },
          h('a', { class: 'card play__card', href: activityUrl(a.id), target: '_blank', rel: 'noopener' },
            h('span', { class: 'play__icon', 'aria-hidden': 'true' }, a.icon),
            h('h3', { class: 'card__title' }, pick(a.title, lang)),
            h('p', {}, pick(a.text, lang)),
            h('span', { class: 'play__go' }, t(lang, 'play.go')),
          ),
        ),
      ),
    ),
    h('p', { class: 'section__action' },
      h('a', { class: 'btn btn--primary', href: PATIO.url, target: '_blank', rel: 'noopener' }, t(lang, 'play.all')),
    ),
  );
}
