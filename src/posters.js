/**
 * Pone la portada de los videos solo cuando su sección se acerca a la pantalla.
 * La vista oculta nunca se acerca, así que en «Desarrollador» no se descargan.
 */
export function initPosters(root, { IO = window.IntersectionObserver } = {}) {
  const videos = [...root.querySelectorAll('video[data-poster]')];
  if (videos.length === 0) return () => {};
  const show = () => videos.forEach((v) => { v.poster = v.dataset.poster; });
  if (typeof IO !== 'function') { show(); return () => {}; }

  const io = new IO((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    show();
  }, { rootMargin: '100% 0px' });
  // La sección y no cada video: mientras está lejos, el navegador no acomoda lo que tiene dentro.
  io.observe(videos[0].closest('section') ?? videos[0]);
  return () => io.disconnect();
}
