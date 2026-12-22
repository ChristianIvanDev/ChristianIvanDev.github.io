import { h, externalLink } from './dom.js';
import { t } from '../i18n.js';
import { CONTACT, primaryCta, ctaLink, whatsappHref } from './contact.js';

/** Barra inferior fija con la llamada a la acción principal (solo móvil). En la vista Desarrollador lleva el contacto directo. */
export function renderStickyBar(lang, view = 'teacher') {
  if (view === 'developer') {
    const text = t(lang, 'sticky.developer.text');
    return h('div', { class: 'sticky-cta', role: 'region', 'aria-label': text },
      h('p', { class: 'sticky-cta__text' }, text),
      h('div', { class: 'sticky-cta__pair' },
        h('a', { class: 'btn btn--light sticky-cta__btn', href: `mailto:${CONTACT.email}` }, t(lang, 'sticky.developer.email')),
        externalLink(whatsappHref(lang, t(lang, 'contact.whatsappMessage.developer')), t(lang, 'sticky.developer.whatsapp'), t(lang, 'project.link.newtab'), { class: 'btn btn--light sticky-cta__btn' }),
      ),
    );
  }
  const cta = primaryCta(lang);
  return h('div', { class: 'sticky-cta', role: 'region', 'aria-label': t(lang, 'sticky.text') },
    h('p', { class: 'sticky-cta__text' }, t(lang, 'sticky.text')),
    ctaLink(lang, cta, { class: 'btn btn--light sticky-cta__btn' }),
  );
}
