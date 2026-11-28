import { h, externalLink } from './dom.js';
import { t, pick } from '../i18n.js';
import { QUESTIONS, RESULTS, recommend } from '../content/quiz.js';
import { STAGES } from '../content/learning.js';
import { PATIO, activityUrl } from '../content/playground.js';
import { primaryCta, ctaLink, whatsappHref } from './contact.js';
import { sectionHead } from './shared.js';
import { prefersReduced } from '../motion.js';

const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

/** Entrada de un elemento nuevo: sube un poco y aparece. Con movimiento reducido, solo aparece. */
function enter(el, delay = 0) {
  if (typeof el.animate !== 'function') return;
  const reduced = prefersReduced();
  el.animate(
    reduced ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
    { duration: reduced ? 160 : 260, delay, easing: EASE_OUT, fill: 'backwards' },
  );
}

/** El mensaje de WhatsApp ya escrito con lo que contestó, para que solo tenga que enviarlo. */
export function quizMessage(lang, answers, stageId) {
  const age = QUESTIONS[0].options.find((o) => o.id === answers.age);
  const stage = STAGES.find((s) => s.id === stageId);
  return t(lang, 'quiz.message').replace('{age}', pick(age.label, lang)).replace('{stage}', pick(stage.title, lang));
}

/** «¿Por dónde empieza tu hijo?»: las preguntas se van desplegando conforme se contestan. */
export function renderQuiz(lang) {
  const answers = {};
  let current = 0;
  const total = QUESTIONS.length;

  const bar = h('span', { class: 'quiz__bar' });
  const counter = h('p', { class: 'quiz__count', 'aria-live': 'polite' });
  const steps = h('ol', { class: 'quiz__steps' });
  const result = h('div', { class: 'quiz__result', 'aria-live': 'polite' });

  const answered = () => QUESTIONS.filter((q) => answers[q.id]).length;

  function summary(q, i) {
    const chosen = q.options.find((o) => o.id === answers[q.id]);
    return h('li', { class: 'quiz__step quiz__step--done', 'data-step': q.id },
      h('span', { class: 'quiz__check', 'aria-hidden': 'true' }, '✓'),
      h('span', { class: 'quiz__q' }, pick(q.title, lang)),
      h('strong', { class: 'quiz__a' }, chosen.icon ? `${chosen.icon} ` : '', pick(chosen.label, lang)),
      h('button', { type: 'button', class: 'quiz__change', onclick: () => go(i, { focus: true }) },
        t(lang, 'quiz.change'), h('span', { class: 'visually-hidden' }, `: ${pick(q.title, lang)}`)),
    );
  }

  function question(q) {
    const legendId = `quiz-q-${q.id}`;
    return h('li', { class: 'quiz__step quiz__step--current', 'data-step': q.id },
      h('fieldset', { class: 'quiz__fieldset', 'aria-labelledby': legendId },
        h('h3', { class: 'quiz__title', id: legendId, tabindex: '-1' }, pick(q.title, lang)),
        h('div', { class: `quiz__options ${q.options.some((o) => o.icon) ? 'quiz__options--icons' : ''}`.trim() },
          q.options.map((o) =>
            h('button', {
              type: 'button',
              class: 'quiz__option',
              'aria-pressed': String(answers[q.id] === o.id),
              onclick: () => choose(q, o),
            }, o.icon ? h('span', { class: 'quiz__icon', 'aria-hidden': 'true' }, o.icon) : null, pick(o.label, lang)),
          ),
        ),
      ),
    );
  }

  function renderResult() {
    const stageId = recommend(answers);
    const stage = STAGES.find((s) => s.id === stageId);
    const r = RESULTS[stageId];
    const activity = PATIO.activities.find((a) => a.id === r.tryId);
    const newTab = t(lang, 'project.link.newtab');
    const bookCta = primaryCta(lang);
    const parts = [
      h('p', { class: 'card__label' }, t(lang, 'quiz.result.label')),
      h('h3', { class: 'quiz__stage', tabindex: '-1' }, pick(stage.title, lang)),
      h('p', { class: 'quiz__why' }, pick(r.why, lang)),
      h('p', { class: 'card__label quiz__month-label' }, t(lang, 'quiz.month')),
      h('ol', { class: 'quiz__month' }, pick(r.month, lang).map((m) => h('li', {}, m))),
      h('div', { class: 'cta-row quiz__actions' },
        externalLink(whatsappHref(lang, quizMessage(lang, answers, stageId)), t(lang, 'quiz.whatsapp'), newTab, { class: 'btn btn--primary', 'data-cta': 'quiz' }),
        bookCta.kind === 'booking' ? ctaLink(lang, bookCta, { class: 'btn btn--secondary' }) : null,
        externalLink(activityUrl(activity.id), `${t(lang, 'quiz.try')} ${pick(activity.title, lang)}`, newTab, { class: 'btn btn--light' }),
      ),
      h('button', { type: 'button', class: 'quiz__restart', onclick: restart }, t(lang, 'quiz.restart')),
    ];
    result.replaceChildren(h('div', { class: 'quiz__result-card', 'data-stage': stageId }, parts));
    // Escalonado: cada parte entra 50 ms después de la anterior.
    [...result.firstChild.children].forEach((el, i) => enter(el, i * 50));
    [...result.querySelectorAll('.quiz__month li')].forEach((el, i) => enter(el, 200 + i * 60));
    return result.querySelector('.quiz__stage');
  }

  function render({ focus = false, animateCurrent = true } = {}) {
    const done = answered();
    bar.style.transform = `scaleX(${done / total})`;
    const finished = current >= total;
    counter.textContent = finished ? t(lang, 'quiz.done') : t(lang, 'quiz.progress').replace('{n}', String(current + 1)).replace('{total}', String(total));

    const items = [];
    QUESTIONS.forEach((q, i) => {
      if (i === current) items.push(question(q));
      else if (answers[q.id]) items.push(summary(q, i));
    });
    steps.replaceChildren(...items);

    let target = null;
    if (finished) {
      target = renderResult();
    } else {
      result.replaceChildren();
      const node = steps.querySelector('.quiz__step--current');
      if (animateCurrent) enter(node);
      target = node.querySelector('.quiz__title');
    }
    if (focus && target) {
      target.focus({ preventScroll: true });
      target.closest('.quiz__step, .quiz__result')?.scrollIntoView?.({ block: 'nearest', behavior: prefersReduced() ? 'auto' : 'smooth' });
    }
  }

  function choose(q, option) {
    answers[q.id] = option.id;
    // Sigue en la primera pregunta sin contestar; si ya están todas, el resultado.
    const next = QUESTIONS.findIndex((x) => !answers[x.id]);
    current = next === -1 ? total : next;
    render({ focus: true });
  }

  function go(i, opts) {
    current = i;
    render(opts);
  }

  function restart() {
    for (const k of Object.keys(answers)) delete answers[k];
    go(0, { focus: true });
  }

  const section = h('section', { class: 'section', id: 'quiz', 'data-section': 'quiz', 'aria-labelledby': 'quiz-heading' },
    sectionHead(lang, { id: 'quiz-heading', titleKey: 'quiz.title', leadKey: 'quiz.lead' }),
    h('div', { class: 'card quiz' },
      h('div', { class: 'quiz__progress', 'aria-hidden': 'true' }, bar),
      counter,
      steps,
      result,
    ),
  );
  render({ animateCurrent: false });
  return section;
}
