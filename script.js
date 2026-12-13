/* =========================
   MENÚ DE NAVEGACIÓN
========================= */

const button = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');

button.addEventListener('click', () => {

  const isOpen = navigation.classList.toggle('open');

  button.setAttribute('aria-expanded', String(isOpen));

});


/* Cerrar menú al seleccionar una sección */

navigation.querySelectorAll('a').forEach((link) => {

  link.addEventListener('click', () => {

    navigation.classList.remove('open');

    button.setAttribute('aria-expanded', 'false');

  });

});


/* =========================
   MARINERAS DESPLEGABLES
========================= */

const marineras = document.querySelectorAll('.obra-toggle');

marineras.forEach((marinera) => {

  marinera.addEventListener('click', () => {

    const panelId = marinera.getAttribute('aria-controls');

    const panel = document.getElementById(panelId);

    if (!panel) return;

    const abierta = panel.classList.toggle('abierta');

    marinera.setAttribute('aria-expanded', String(abierta));

    panel.inert = !abierta;

    if (abierta) {

      panel.querySelectorAll('img').forEach((imagen) => {

        imagen.loading = 'eager';

      });

    }

  });

});


/* =========================
   AÑO AUTOMÁTICO DEL FOOTER
========================= */

document.querySelector('#year').textContent =
  new Date().getFullYear();

/* =========================
   VISOR DE IMÁGENES
   LIGHTBOX
========================= */

(() => {

  const visor = document.getElementById('lightbox');
  const imagen = document.getElementById('lightbox-img');

  const contenido = visor.querySelector('.lightbox-content');

  const cerrar = document.getElementById('lightbox-close');
  const aumentar = document.getElementById('zoom-in');
  const reducir = document.getElementById('zoom-out');
  const restablecer = document.getElementById('zoom-reset');

  const selector = [
    '.obra-contenido img',
    '#lm-catalogo figure img',
    '.gallery-item img'
  ].join(', ');

  let escala = 1;
  let anchoInicial = 0;


  /* Abrir visor */

  function abrirVisor(original) {

    if (!original.naturalWidth) return;

    imagen.src = original.currentSrc || original.src;
    imagen.alt = original.alt;

    escala = 1;

    imagen.style.width = '';
    imagen.classList.remove('ampliada');

    restablecer.textContent = '100%';

    visor.showModal();

    document.documentElement.classList.add(
      'lightbox-abierto'
    );

    imagen.onload = () => {

      anchoInicial = imagen.getBoundingClientRect().width;

      contenido.scrollTop = 0;
      contenido.scrollLeft = 0;

    };

    if (imagen.complete) {
      anchoInicial = imagen.getBoundingClientRect().width;
    }

  }


  /* Cerrar visor */

  function cerrarVisor() {
    visor.close();
  }

  visor.addEventListener('close', () => {

    document.documentElement.classList.remove(
      'lightbox-abierto'
    );

    imagen.onload = null;
    imagen.removeAttribute('src');

    escala = 1;
    anchoInicial = 0;

  });


  /* Aplicar zoom */

  function aplicarZoom(nuevaEscala) {

    if (!anchoInicial) return;

    escala = Math.min(4, Math.max(1, nuevaEscala));

    if (escala === 1) {

      imagen.classList.remove('ampliada');
      imagen.style.width = '';

    } else {

      imagen.classList.add('ampliada');

      imagen.style.width =
        (anchoInicial * escala) + 'px';

    }

    restablecer.textContent =
      Math.round(escala * 100) + '%';

  }


  /* Detectar imágenes actuales y futuras */

  document.addEventListener('click', (evento) => {

    const original = evento.target.closest(selector);

    if (!original) return;

    evento.preventDefault();

    abrirVisor(original);

  });


  /* Controles de ampliación */

  aumentar.addEventListener('click', () => {
    aplicarZoom(escala + 0.25);
  });

  reducir.addEventListener('click', () => {
    aplicarZoom(escala - 0.25);
  });

  restablecer.addEventListener('click', () => {
    aplicarZoom(1);
  });


  /* Ampliar pulsando sobre la imagen */

  imagen.addEventListener('click', () => {

    if (escala === 1) {
      aplicarZoom(2);
    } else {
      aplicarZoom(1);
    }

  });


  /* Botón de cierre */

  cerrar.addEventListener('click', cerrarVisor);


  /* Cerrar al pulsar sobre el fondo */

  contenido.addEventListener('click', (evento) => {

    if (evento.target === contenido) {
      cerrarVisor();
    }

  });


  /* Controles mediante teclado */

  visor.addEventListener('keydown', (evento) => {

    if (evento.key === '+') {
      aplicarZoom(escala + 0.25);
    }

    if (evento.key === '-') {
      aplicarZoom(escala - 0.25);
    }

    if (evento.key === '0') {
      aplicarZoom(1);
    }

  });

})();