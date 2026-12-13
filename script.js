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