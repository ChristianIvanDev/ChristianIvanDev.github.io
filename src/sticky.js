import { renderStickyBar } from './render/stickyBar.js';

/** Se esconde sobre la portada, el contacto y la agenda: ahí ya hay botones para agendar. */
export function stickyVisible({ heroVisible, contactVisible, bookingVisible = false }) {
  return !heroVisible && !contactVisible && !bookingVisible;
}

/**
 * Monta la barra fija de reserva si la vista visible es la de Profesor y la pantalla es de móvil.
 * Devuelve una función que la desmonta.
 */
export function initSticky(root, lang, { IO = window.IntersectionObserver, matchMedia = window.matchMedia?.bind(window) } = {}) {
  const view = root.querySelector('[data-view="teacher"]');
  const mobile = matchMedia?.('(max-width: 640px)').matches;
  if (!view || view.hidden || !mobile || typeof IO !== 'function') return () => {};

  document.querySelectorAll('.sticky-cta').forEach((el) => el.remove());
  const bar = renderStickyBar(lang);
  bar.setAttribute('inert', '');
  document.body.append(bar);
  document.body.classList.add('has-sticky');

  const seen = { heroVisible: true, contactVisible: false, bookingVisible: false };
  const hero = view.querySelector('.hero');
  const contact = view.querySelector('.contact');
  const booking = view.querySelector('#availability');
  const io = new IO((entries) => {
    for (const e of entries) {
      if (e.target === hero) seen.heroVisible = e.isIntersecting;
      if (e.target === contact) seen.contactVisible = e.isIntersecting;
      if (e.target === booking) seen.bookingVisible = e.isIntersecting;
    }
    const visible = stickyVisible(seen);
    bar.classList.toggle('is-visible', visible);
    // Oculta = fuera del orden de tabulación y de los lectores de pantalla.
    bar.toggleAttribute('inert', !visible);
  });
  if (hero) io.observe(hero);
  if (contact) io.observe(contact);
  if (booking) io.observe(booking);

  return () => {
    io.disconnect();
    bar.remove();
    document.body.classList.remove('has-sticky');
  };
}
