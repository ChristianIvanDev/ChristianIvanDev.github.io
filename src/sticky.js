import { renderStickyBar } from './render/stickyBar.js';

/** Se esconde sobre la portada, el contacto y la agenda, donde ya hay botones, y sobre el recorrido 3D, cuyas tarjetas van abajo. */
export function stickyVisible({ heroVisible, contactVisible, bookingVisible = false, journeyVisible = false }) {
  return !heroVisible && !contactVisible && !bookingVisible && !journeyVisible;
}

/**
 * Monta la barra fija de la vista visible si la pantalla es de móvil: reserva (Profesor) o contacto (Desarrollador).
 * Devuelve una función que la desmonta.
 */
export function initSticky(root, lang, { IO = window.IntersectionObserver, matchMedia = window.matchMedia?.bind(window) } = {}) {
  const view = root.querySelector('[data-view]:not([hidden])');
  const mobile = matchMedia?.('(max-width: 640px)').matches;
  if (!view || !mobile || typeof IO !== 'function') return () => {};

  document.querySelectorAll('.sticky-cta').forEach((el) => el.remove());
  const bar = renderStickyBar(lang, view.dataset.view);
  bar.setAttribute('inert', '');
  document.body.append(bar);
  document.body.classList.add('has-sticky');

  const seen = { heroVisible: true, contactVisible: false, bookingVisible: false, journeyVisible: false };
  const hero = view.querySelector('.hero');
  const contact = view.querySelector('.contact');
  const booking = view.querySelector('#availability');
  // Sin 3D el recorrido es una lista normal y la barra no estorba
  const journey = view.querySelector('.journey.is-live .journey__track');
  const io = new IO((entries) => {
    for (const e of entries) {
      if (e.target === hero) seen.heroVisible = e.isIntersecting;
      if (e.target === contact) seen.contactVisible = e.isIntersecting;
      if (e.target === journey) seen.journeyVisible = e.isIntersecting;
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
  if (journey) io.observe(journey);

  return () => {
    io.disconnect();
    bar.remove();
    document.body.classList.remove('has-sticky');
  };
}
