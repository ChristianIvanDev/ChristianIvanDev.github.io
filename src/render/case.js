import { h, externalLink } from './dom.js';
import { t, pick } from '../i18n.js';
import { PROJECTS } from '../content/projects.js';
import { projectIcon, projectLinks } from './projectCard.js';
import { contactButtons } from './contact.js';

/** De vuelta al portafolio, en la vista de desarrollador y el mismo idioma. */
export const homeHref = (lang, hash = '') => `./?view=developer${lang === 'es' ? '' : `&lang=${lang}`}${hash}`;

function section(id, title, ...children) {
  return h('section', { class: 'section', 'aria-labelledby': id }, h('h2', { class: 'section__title', id }, title), children);
}

/** El renglón real del archivo: los errores se marcan hasta que la persona lo pide. */
function puzzle(p, lang) {
  const list = h('ol', { class: 'spot__errors', id: 'spot-errors', hidden: true },
    p.errors.map((e) => h('li', {}, h('strong', {}, pick(e.title, lang)), h('span', {}, pick(e.text, lang)))));
  const button = h('button', { type: 'button', class: 'btn btn--light', 'aria-expanded': 'false', 'aria-controls': 'spot-errors', onClick: () => {
    const open = root.classList.toggle('is-open');
    list.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.textContent = pick(open ? p.hide : p.show, lang);
  } }, pick(p.show, lang));
  const root = h('div', { class: 'card spot' },
    h('code', { class: 'spot__line' }, p.line.map(([text, n]) => (n ? h('mark', { 'data-n': String(n), class: text.length < 12 ? 'is-short' : null }, text) : text))),
    h('p', { class: 'spot__ask' }, pick(p.ask, lang)),
    list,
    button,
    h('p', { class: 'case-note' }, pick(p.note, lang)),
  );
  return root;
}

const node = (item, lang, className = '') =>
  h('div', { class: `flow-node ${className}`.trim() }, h('strong', {}, pick(item.title, lang)), h('span', {}, pick(item.text, lang)));

function diagram(d, lang) {
  return h('div', { class: 'flow-map' },
    h('div', { class: 'flow-map__before' },
      h('p', { class: 'flow-map__label' }, pick(d.before, lang)),
      node(d.source, lang),
    ),
    h('div', { class: 'flow-map__here' },
      h('p', { class: 'flow-map__label' }, pick(d.here, lang)),
      h('div', { class: 'flow-map__in' }, node(d.web, lang), node(d.cli, lang)),
      h('div', { class: 'flow-map__engine' }, node(d.engine, lang, 'flow-node--main')),
      node(d.report, lang),
    ),
  );
}

/** Página de un caso completo. `c` es un archivo de content/cases. */
export function renderCase(c, lang, { onLang } = {}) {
  const project = PROJECTS.find((p) => p.id === c.id);
  const [shot] = project.images;
  return h('div', { class: 'case-page' },
    h('header', { class: 'topbar topbar--case' },
      h('div', { class: 'topbar__inner' },
        h('a', { class: 'topbar__brand', href: homeHref(lang) }, t(lang, 'nav.brand')),
        h('button', { type: 'button', class: 'lang-btn', 'data-action': 'toggle-lang', 'aria-label': t(lang, 'nav.lang.aria'), onClick: onLang }, t(lang, 'nav.lang.switch')),
      ),
    ),
    h('main', { class: 'page', id: 'top' },
      h('a', { class: 'text-link case-back', href: homeHref(lang, '#best-developer') }, t(lang, 'case.back')),
      h('div', { class: 'card card--pink case-hero' },
        h('div', { class: 'case-hero__name' }, projectIcon(c.id), h('p', {}, pick(project.title, lang))),
        h('h1', { class: 'hero__title' }, pick(c.title, lang)),
        h('p', { class: 'hero__lead' }, pick(c.lead, lang)),
        projectLinks(project, lang),
      ),
      h('dl', { class: 'case-facts' }, c.facts.map((f) => h('div', { class: 'card' }, h('dt', {}, pick(f.label, lang)), h('dd', {}, f.n)))),

      section('case-problem', pick(c.problem.title, lang),
        h('div', { class: 'case-text' }, c.problem.text.map((x) => h('p', {}, pick(x, lang)))),
        puzzle(c.problem, lang),
      ),

      section('case-decision', pick(c.decision.title, lang),
        h('div', { class: 'case-text' }, h('p', {}, pick(c.decision.text, lang))),
        h('ul', { class: 'options' }, c.decision.options.map((o) =>
          h('li', { class: `card ${o.chosen ? 'card--pink options__chosen' : ''}`.trim() },
            o.chosen ? h('p', { class: 'card__label' }, pick(c.decision.chosen, lang)) : null,
            h('h3', {}, pick(o.title, lang)),
            h('p', {}, pick(o.text, lang))))),
        h('p', { class: 'case-text' }, pick(c.decision.cost, lang)),
      ),

      section('case-diagram', pick(c.diagram.title, lang),
        h('p', { class: 'section__lead' }, pick(c.diagram.lead, lang)),
        diagram(c.diagram, lang),
      ),

      section('case-steps', pick(c.steps.title, lang),
        h('p', { class: 'section__lead' }, pick(c.steps.lead, lang)),
        h('div', { class: 'case-steps' },
          h('ol', { class: 'steps-list' }, c.steps.items.map((s) =>
            h('li', {}, h('strong', {}, pick(s.title, lang)), h('span', {}, pick(s.text, lang))))),
          h('figure', { class: 'case-shot' },
            h('img', { src: shot.src, alt: pick(shot.alt, lang), loading: 'lazy', decoding: 'async' }),
            h('figcaption', {}, pick(c.steps.caption, lang))),
        ),
      ),

      section('case-proof', pick(c.proof.title, lang),
        h('dl', { class: 'case-proof' }, c.proof.items.map((p) =>
          h('div', { class: 'card' }, h('dt', {}, pick(p.title, lang)), h('dd', {}, pick(p.text, lang))))),
      ),

      section('case-limits', pick(c.limits.title, lang),
        h('ul', { class: 'case-limits' }, c.limits.items.map((x) => h('li', {}, pick(x, lang)))),
        h('h3', { class: 'case-sub' }, pick(c.limits.doubtTitle, lang)),
        h('p', { class: 'case-text' }, pick(c.limits.doubt, lang)),
        h('p', { class: 'case-text case-note' }, pick(c.origin, lang)),
      ),

      h('section', { class: 'section contact', 'aria-labelledby': 'case-contact' },
        h('div', { class: 'card card--pink' },
          h('h2', { class: 'contact__title', id: 'case-contact' }, t(lang, 'contact.developer.title')),
          h('p', { class: 'contact__lead' }, t(lang, 'contact.developer.lead')),
          contactButtons(lang, { message: t(lang, 'contact.whatsappMessage.developer') }),
        ),
      ),
    ),
  );
}
