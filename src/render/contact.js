import { h, externalLink } from './dom.js';
import { t } from '../i18n.js';
import { socialLinks } from './proof.js';

export const CONTACT = {
  phoneDisplay: '+52 753 150 1861',
  whatsappNumber: '527531501861',
  email: 'christianespinozagaytan@gmail.com',
  superprof: 'https://www.superprof.mx/profesor-joven-con-anos-experiencia-programacion-aprende-desarrollo-web-python-css-roblox-desde-cero.html',
  linkedin: 'https://www.linkedin.com/in/christianieg/',
  /** Página de reservas de Google Calendar. Vacía = se usa WhatsApp como llamada principal. */
  booking: 'https://calendar.app.google/kydiVgoRNTarLdCv6',
  // La misma agenda de Google Calendar, en su versión para insertar en la página. Solo muestra
  // los horarios libres: lo que ya está ocupado en el calendario no aparece.
  bookingEmbed: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2BgaDrd92fnfbZeHAozXIbJAgLYnJwn9T_G4_Ta2DRApcSEY_Z1H5NgRnOrKEyRnV-A1EcA4Hb?gv=true',
};

export function whatsappHref(lang, text = t(lang, 'contact.whatsappMessage')) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Id de la sección con la agenda dentro de la página (render/trust.js). */
export const AVAILABILITY_ID = 'availability';

/**
 * Llamada a la acción principal. Con la agenda insertada en la página, baja a «Horarios
 * disponibles»; si solo hay enlace de reservas, lo abre; si no hay ninguno, WhatsApp.
 */
export function primaryCta(lang, { booking = CONTACT.booking, embed = CONTACT.bookingEmbed } = {}) {
  if (booking && embed) return { kind: 'booking', href: `#${AVAILABILITY_ID}`, label: t(lang, 'cta.book'), internal: true };
  if (booking) return { kind: 'booking', href: booking, label: t(lang, 'cta.book') };
  return { kind: 'whatsapp', href: whatsappHref(lang), label: t(lang, 'cta.whatsapp') };
}

/** El enlace de la llamada principal: interno sin pestaña nueva, externo con ella. */
export function ctaLink(lang, cta, attrs = {}) {
  if (cta.internal) return h('a', { href: cta.href, ...attrs }, cta.label);
  return externalLink(cta.href, cta.label, t(lang, 'project.link.newtab'), attrs);
}

/**
 * Botones de contacto. Con `primary`, el primero es la reserva (vista Profesor);
 * sin él, WhatsApp + correo (vista Desarrollador).
 */
export function contactButtons(lang, { size = 'lg', primary = false, message } = {}) {
  const newTab = t(lang, 'project.link.newtab');
  const cta = primary ? primaryCta(lang) : null;
  const buttons = [];
  if (cta?.kind === 'booking') {
    buttons.push(ctaLink(lang, cta, { class: 'btn btn--primary', 'data-cta': 'booking' }));
    buttons.push(externalLink(whatsappHref(lang), t(lang, 'cta.whatsapp'), newTab, { class: 'btn btn--secondary' }));
  } else {
    buttons.push(externalLink(whatsappHref(lang, message), t(lang, 'cta.whatsapp'), newTab, { class: 'btn btn--primary' }));
  }
  buttons.push(h('a', { class: 'btn btn--secondary', href: `mailto:${CONTACT.email}` }, t(lang, 'cta.email')));
  return h('div', { class: `cta-row cta-row--${size}` }, buttons);
}

export function guaranteeLine(lang) {
  return h('p', { class: 'guarantee' }, t(lang, 'guarantee.text'));
}

export function renderContact(lang, view) {
  return h('section', { class: 'section contact', id: `contact-section-${view}`, 'aria-labelledby': `contact-${view}` },
    h('div', { class: 'bento' },
      h('div', { class: 'card card--pink span-4 contact__main' },
        h('h2', { id: `contact-${view}`, class: 'contact__title' }, t(lang, `contact.${view}.title`)),
        h('p', { class: 'contact__lead' }, t(lang, `contact.${view}.lead`)),
        contactButtons(lang, view === 'teacher' ? { primary: true } : { message: t(lang, 'contact.whatsappMessage.developer') }),
        view === 'teacher' ? guaranteeLine(lang) : null,
      ),
      h('div', { class: 'card span-2 contact__side' },
        h('p', { class: 'card__label' }, t(lang, 'contact.superprof.lead')),
        externalLink(CONTACT.superprof, t(lang, 'cta.superprof'), t(lang, 'project.link.newtab'), { class: 'text-link' }),
        h('p', { class: 'card__label contact__gap' }, t(lang, 'contact.linkedin')),
        externalLink(CONTACT.linkedin, 'linkedin.com/in/christianieg', t(lang, 'project.link.newtab'), { class: 'text-link' }),
        h('p', { class: 'card__label contact__gap' }, t(lang, 'social.follow')),
        socialLinks(lang, 'social--compact'),
      ),
    ),
  );
}
