import { h, externalLink } from './dom.js';
import { t, pick } from '../i18n.js';
import { asset } from '../paths.js';
import { isReleased } from '../content/projects.js';

const LINK_LABEL = { roblox: 'project.play.roblox', steam: 'project.view.steam', demo: 'project.view.demo' };

const releaseDate = (iso, lang) =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-MX', { day: 'numeric', month: 'long' }).format(new Date(`${iso}T12:00:00`));

const CUSTOMS_SNIPPET = `@router.get("/pedimentos/{folio}")
async def consultar(folio: str, db=Depends(get_db)):
    pedimento = await db.buscar(folio)
    if pedimento is None:
        raise HTTPException(404)
    return PedimentoOut.from_orm(pedimento)`;

/** Icono del proyecto. Es decorativo: el nombre va siempre al lado. */
export const projectIcon = (id) =>
  h('img', { class: 'project__icon', src: asset(`assets/icons/${id}.svg`), alt: '', width: 64, height: 64, loading: 'lazy', decoding: 'async' });

export function media(project, lang, { eager }) {
  const [first] = project.images;
  if (!first) {
    return h('figure', { class: 'project__media project__media--code' },
      h('pre', { 'aria-label': t(lang, 'project.customs.code') }, h('code', {}, CUSTOMS_SNIPPET)),
    );
  }
  return h('figure', { class: 'project__media' },
    h('img', {
      src: first.src,
      alt: pick(first.alt, lang),
      loading: eager ? null : 'lazy',
      decoding: 'async',
    }),
  );
}

export function projectLinks(project, lang) {
  // Un proyecto de servidor puede tener código y no tener demostración.
  if (!project.link && !project.code) return null;
  return h('div', { class: 'project__links' },
    project.link
      ? externalLink(project.link.href, t(lang, LINK_LABEL[project.link.kind]), t(lang, 'project.link.newtab'), {
          class: `btn btn--light project__link project__link--${project.link.kind}`,
        })
      : null,
    project.code
      ? externalLink(project.code, t(lang, 'project.view.code'), t(lang, 'project.link.newtab'), {
          class: 'btn btn--light project__link project__link--code',
        })
      : null,
  );
}

/**
 * Encabezado con icono, nombre y botón de detalles. En celular la tarjeta sale resumida y el botón abre
 * lo demás (clase is-open); en pantallas grandes todo está a la vista y el CSS esconde el botón.
 */
function foldableHead(project, lang) {
  const title = pick(project.title, lang);
  const label = (open) => t(lang, open ? 'project.details.close' : 'project.details.open').replace('{n}', title);
  return h('div', { class: 'project__head' },
    projectIcon(project.id),
    h('h3', { class: 'project__title' }, title),
    h('button', { type: 'button', class: 'project__toggle', 'aria-expanded': 'false', 'aria-label': label(false), onClick: (e) => {
      const button = e.currentTarget;
      const open = button.closest('.project').classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', label(open));
    } }),
  );
}

const stackList = (project, lang) =>
  h('ul', { class: 'project__stack', 'aria-label': t(lang, 'project.stack') }, project.stack.map((s) => h('li', {}, s)));

/** Tarjeta de «Lo mejor»: cuenta el problema, la decisión y la comprobación en vez de la lista de funciones. */
export function renderBestCard(best, project, lang) {
  const parts = [['problem', best.problem], ['decision', best.decision], [best.proof ?? 'result', best.result]];
  return h('article', { class: 'card card--flush project project--fold span-3', 'data-best': project.id, 'data-reveal': '', 'data-tilt': '' },
    media(project, lang, { eager: false }),
    h('div', { class: 'project__body' },
      foldableHead(project, lang),
      h('dl', { class: 'case' }, parts.map(([key, text]) =>
        h('div', {}, h('dt', {}, t(lang, `best.${key}`)), h('dd', {}, pick(text, lang))))),
      stackList(project, lang),
      best.page
        ? h('a', { class: 'text-link project__case', href: `./${best.page}${lang === 'es' ? '' : `?lang=${lang}`}` }, t(lang, 'case.read'))
        : null,
      projectLinks(project, lang),
    ),
  );
}

export function renderProjectCard(project, lang, { detailed = false, className = '', now = new Date() } = {}) {
  // Una app web que aún se está publicando se muestra en desarrollo y sin enlaces.
  const released = isReleased(project, now);
  const badges = h('div', { class: 'project__badges' },
    // En la vista por temas, «Otros proyectos» ya no dice nada: la categoría lo ubica.
    detailed && project.group === 'other' ? null : h('span', { class: 'chip' }, t(lang, `projects.group.${project.chip ?? project.group}`)),
    project.status === 'in-dev' || !released ? h('span', { class: 'chip chip--warn' }, t(lang, 'project.status.indev')) : null,
    !released ? h('span', { class: 'chip' }, `${t(lang, 'project.release')} ${releaseDate(project.release, lang)}`) : null,
  );

  const body = h('div', { class: 'project__body' },
    badges,
    detailed
      ? foldableHead(project, lang)
      : h('div', { class: 'project__head' }, projectIcon(project.id), h('h3', { class: 'project__title' }, pick(project.title, lang))),
    h('p', { class: 'project__summary' }, pick(project.summary, lang)),
    detailed
      ? [
          h('p', { class: 'card__label project__sub' }, t(lang, 'project.features')),
          h('ul', { class: 'project__features' }, pick(project.features, lang).map((f) => h('li', {}, f))),
        ]
      : null,
    stackList(project, lang),
    released ? projectLinks(project, lang) : null,
  );

  return h('article', {
    class: `card card--flush project ${detailed ? 'project--fold' : ''} ${project.featured ? 'project--featured' : ''} ${className}`.trim(),
    'data-project': project.id,
    'data-reveal': detailed ? '' : null,
    'data-tilt': '',
  }, media(project, lang, { eager: false }), body);
}
