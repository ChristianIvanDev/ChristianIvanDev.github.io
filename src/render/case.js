import { h, externalLink } from './dom.js';
import { t, pick } from '../i18n.js';
import { PROJECTS } from '../content/projects.js';
import { CASES } from '../content/cases/index.js';
import { projectIcon, projectLinks } from './projectCard.js';
import { contactButtons } from './contact.js';

/** De vuelta al portafolio, en la vista de desarrollador y el mismo idioma. */
export const homeHref = (lang, hash = '') => `./?view=developer${lang === 'es' ? '' : `&lang=${lang}`}${hash}`;

function section(id, title, ...children) {
  return h('section', { class: 'section', 'aria-labelledby': id }, h('h2', { class: 'section__title', id }, title), children);
}

/** Botón que descubre y vuelve a esconder una respuesta. */
function revealButton(p, lang, id, onToggle) {
  let open = false;
  const button = h('button', { type: 'button', class: 'btn btn--light', 'aria-expanded': 'false', 'aria-controls': id, onClick: () => {
    open = !open;
    onToggle(open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = pick(open ? p.hide : p.show, lang);
  } }, pick(p.show, lang));
  return button;
}

/** El renglón real del archivo: los errores se marcan hasta que la persona lo pide. */
function puzzle(p, lang) {
  const list = h('ol', { class: 'spot__errors', id: 'spot-errors', hidden: true },
    p.errors.map((e) => h('li', {}, h('strong', {}, pick(e.title, lang)), h('span', {}, pick(e.text, lang)))));
  const root = h('div', { class: 'card spot' },
    h('code', { class: 'spot__line' }, p.line.map(([text, n]) => (n ? h('mark', { 'data-n': String(n), class: text.length < 12 ? 'is-short' : null }, text) : text))),
    h('p', { class: 'spot__ask' }, pick(p.ask, lang)),
    list,
    revealButton(p, lang, 'spot-errors', (open) => { root.classList.toggle('is-open', open); list.hidden = !open; }),
    h('p', { class: 'case-note' }, pick(p.note, lang)),
  );
  return root;
}

/** Dos personas y una hora: el final de la historia sale al tocar el botón. */
function race(p, lang) {
  const steps = p.steps.map((s) =>
    h('li', { class: s.later ? 'race__save' : null, 'data-who': String(s.who), hidden: Boolean(s.later) }, h('strong', {}, s.name), ` ${pick(s.text, lang)}`));
  const answer = h('p', { class: 'race__answer', id: 'race-answer', hidden: true }, pick(p.answer, lang));
  return h('div', { class: 'card spot' },
    h('ol', { class: 'race' }, steps),
    h('p', { class: 'spot__ask' }, pick(p.ask, lang)),
    answer,
    revealButton(p, lang, 'race-answer', (open) => {
      steps.forEach((el, i) => { el.hidden = Boolean(p.steps[i].later) && !open; });
      answer.hidden = !open;
    }),
  );
}

/** Un plan real: primero lo que dice, y al tocar el botón, lo que tardó cada paso por su cuenta. */
function plan(p, lang) {
  const real = p.steps.map((s) =>
    h('div', { class: 'plan__real', hidden: true },
      h('dt', {}, pick(p.real, lang)), h('dd', {}, s.real),
      h('span', { class: 'plan__bar', 'aria-hidden': 'true' }, h('span', { style: `width: ${s.share}%` }))));
  const answer = h('p', { class: 'race__answer', id: 'plan-answer', hidden: true }, pick(p.answer, lang));
  return h('div', { class: 'card spot' },
    h('ol', { class: 'plan' }, p.steps.map((s, i) =>
      h('li', { style: `--depth: ${i}` },
        h('p', {}, h('strong', {}, s.name), h('span', {}, pick(s.text, lang))),
        h('dl', {}, h('div', {}, h('dt', {}, pick(p.says, lang)), h('dd', {}, pick(s.says, lang))), real[i])))),
    h('p', { class: 'spot__ask' }, pick(p.ask, lang)),
    answer,
    revealButton(p, lang, 'plan-answer', (open) => { [...real, answer].forEach((el) => { el.hidden = !open; }); }),
  );
}

/** Dos facturas que cuadran: solo la firma dice cuál cambió. */
function seal(p, lang) {
  const row = (label, value) => h('div', {}, h('dt', {}, pick(label, lang)), h('dd', {}, value));
  const checks = p.invoices.map((x) =>
    h('div', { class: `seal__check ${x.ok ? '' : 'is-wrong'}`.trim(), hidden: true },
      h('dl', {}, row(p.signedLabel, h('code', {}, p.signed)), row(p.ownLabel, h('code', {}, x.own))),
      h('p', {}, pick(x.ok ? p.valid : p.invalid, lang))));
  const answer = h('p', { class: 'race__answer', id: 'seal-answer', hidden: true }, pick(p.answer, lang));
  return h('div', { class: 'card spot' },
    h('ul', { class: 'seal' }, p.invoices.map((x, i) =>
      h('li', {}, h('strong', {}, pick(x.name, lang)), h('dl', {}, x.values.map((v, j) => row(p.rows[j], v))), checks[i]))),
    h('p', { class: 'spot__ask' }, pick(p.ask, lang)),
    answer,
    revealButton(p, lang, 'seal-answer', (open) => { [...checks, answer].forEach((el) => { el.hidden = !open; }); }),
  );
}

/** El mismo cambio visto desde los dos lados: rompe de uno y del otro no. */
function sides(p, lang) {
  const cells = [];
  const cell = (c, i) => {
    const verdict = h('strong', {}, pick(p.unknown, lang));
    const why = h('span', { hidden: true }, pick(c.why[i], lang));
    const dd = h('dd', {}, verdict, why);
    cells.push((open) => {
      verdict.textContent = pick(!open ? p.unknown : c.breaks[i] ? p.yes : p.no, lang);
      dd.className = !open ? '' : c.breaks[i] ? 'is-break' : 'is-safe';
      why.hidden = !open;
    });
    return h('div', {}, h('dt', {}, pick(p.sides[i], lang)), dd);
  };
  const answer = h('p', { class: 'race__answer', id: 'sides-answer', hidden: true }, pick(p.answer, lang));
  return h('div', { class: 'card spot' },
    h('ul', { class: 'sides' }, p.changes.map((c) => h('li', {}, h('p', {}, pick(c.name, lang)), h('dl', {}, cell(c, 0), cell(c, 1))))),
    h('p', { class: 'spot__ask' }, pick(p.ask, lang)),
    answer,
    revealButton(p, lang, 'sides-answer', (open) => { cells.forEach((set) => set(open)); answer.hidden = !open; }),
  );
}

const PROBLEMS = { race, plan, seal, sides };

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
      h('div', { class: 'flow-map__in' }, d.inputs.map((x) => node(x, lang))),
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
      h('dl', { class: 'case-facts' }, c.facts.map((f) => h('div', { class: 'card' }, h('dt', {}, pick(f.label, lang)), h('dd', {}, typeof f.n === 'string' ? f.n : pick(f.n, lang))))),

      section('case-problem', pick(c.problem.title, lang),
        h('div', { class: 'case-text' }, c.problem.text.map((x) => h('p', {}, pick(x, lang)))),
        (PROBLEMS[c.problem.kind] ?? puzzle)(c.problem, lang),
      ),

      section('case-decision', pick(c.decision.title, lang),
        h('div', { class: 'case-text' }, h('p', {}, pick(c.decision.text, lang))),
        h('ul', { class: 'options' }, c.decision.options.map((o) =>
          h('li', { class: `card ${o.chosen ? 'card--pink options__chosen' : ''}`.trim() },
            o.chosen ? h('p', { class: 'card__label' }, pick(c.decision.chosen, lang)) : null,
            h('h3', {}, pick(o.title, lang)),
            h('p', {}, pick(o.text, lang))))),
        c.decision.code
          ? h('figure', { class: 'case-code' }, h('pre', { tabindex: '0' }, h('code', {}, c.decision.code)), h('figcaption', {}, pick(c.decision.codeNote, lang)))
          : null,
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
        c.proof.story ? [h('h3', { class: 'case-sub' }, pick(c.proof.storyTitle, lang)), h('p', { class: 'case-text' }, pick(c.proof.story, lang))] : null,
      ),

      section('case-limits', pick(c.limits.title, lang),
        h('ul', { class: 'case-limits' }, c.limits.items.map((x) => h('li', {}, pick(x, lang)))),
        h('h3', { class: 'case-sub' }, pick(c.limits.doubtTitle, lang)),
        h('p', { class: 'case-text' }, pick(c.limits.doubt, lang)),
        h('p', { class: 'case-text case-note' }, pick(c.origin, lang)),
      ),

      section('case-more', t(lang, 'case.more'),
        h('ul', { class: 'case-more' }, Object.values(CASES).filter((x) => x.id !== c.id).map((x) =>
          h('li', {}, projectIcon(x.id), h('a', { class: 'text-link', href: `./${x.file}${lang === 'es' ? '' : `?lang=${lang}`}` }, pick(x.title, lang))))),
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
