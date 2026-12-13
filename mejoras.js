// Cargar con defer o al final del body. No depende del catálogo ni del visor.
(() => {
  const raiz = document.documentElement;
  const cabecera = document.querySelector('.site-header');
  if (!cabecera || document.getElementById('lm-arriba')) return;

  const enlaces = [...cabecera.querySelectorAll('#navigation a[href^="#"]')]
    .map(a => ({ a, seccion: document.getElementById(a.hash.slice(1)) }))
    .filter(item => item.seccion);

  const progreso = document.createElement('div');
  progreso.id = 'lm-progreso';
  progreso.setAttribute('aria-hidden', 'true');

  const arriba = document.createElement('button');
  arriba.type = 'button';
  arriba.id = 'lm-arriba';
  arriba.hidden = true;
  arriba.title = 'Volver al inicio';
  arriba.setAttribute('aria-label', arriba.title);
  arriba.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>';
  document.body.append(progreso, arriba);

    /* =========================
    REGRESO SUAVE AL INICIO
    ========================= */

    let animacionSubida;

    arriba.addEventListener('click', () => {

    cancelAnimationFrame(animacionSubida);

    const posicionInicial = window.scrollY;
    const duracion = 1500;
    const inicio = performance.now();

    function subir(tiempoActual) {

        const tiempo = tiempoActual - inicio;

        const progreso = Math.min(tiempo / duracion, 1);

        // Aceleración y desaceleración suaves
        const suavizado =
        (1 - Math.cos(Math.PI * progreso)) / 2;

        window.scrollTo({
        top: posicionInicial * (1 - suavizado),
        behavior: 'instant'
        });

        if (progreso < 1) {

        animacionSubida = requestAnimationFrame(subir);

        } else {

        cabecera.querySelector('.brand')?.focus({
            preventScroll: true
        });

        }

    }

    animacionSubida = requestAnimationFrame(subir);

    });

  let pendiente = false;
  let ultimoAlto = 0;
  function actualizar() {
    pendiente = false;
    const alto = Math.ceil(cabecera.getBoundingClientRect().height);
    const recorrido = Math.max(0, raiz.scrollHeight - raiz.clientHeight);
    const y = Math.max(0, window.scrollY);
    const fraccion = recorrido ? Math.min(1, y / recorrido) : 0;
    const final = recorrido > 1 && y >= recorrido - 1;
    let activa = null;
    for (const { a, seccion } of enlaces) {
      if (seccion.getBoundingClientRect().top <= alto + 8 || final) activa = a;
    }
    if (ultimoAlto !== alto) {
      raiz.style.setProperty('--lm-alto', alto + 'px');
      ultimoAlto = alto;
    }
    progreso.style.transform = 'scaleX(' + fraccion + ')';
    arriba.hidden = y < Math.min(420, raiz.clientHeight * 0.6);
    for (const { a } of enlaces) {
      if (a === activa) {
        if (a.getAttribute('aria-current') !== 'location') a.setAttribute('aria-current', 'location');
      } else if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
    }
  }
  function programar() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(actualizar);
  }

  window.addEventListener('scroll', programar, { passive: true });
  window.addEventListener('resize', programar);
  window.addEventListener('pageshow', programar);
  if ('ResizeObserver' in window) {
    const cambios = new ResizeObserver(programar);
    cambios.observe(document.body);
    cambios.observe(cabecera);
    enlaces.forEach(({ seccion }) => cambios.observe(seccion));
  }
  actualizar();
})();