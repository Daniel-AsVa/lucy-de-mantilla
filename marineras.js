// Catálogo de Lucy de Mantilla. Añade una línea por obra entre los corchetes.
// Formato: [número del libro, "Título"]. Usa null si no conoces el número.
// Para usar otro nombre de archivo: [31, "Título", "nombre-personalizado"].
// Las imágenes van en imagenes/obras/marineras/ y terminan en -letra.jpg o -relato.jpg.
(() => {
  const obras = [
    [null, "Hermosa Gloriabambina"],
    [2, "Policía a Carta Cabal"],
    [3, "La Voz de La Calle"],
    [4, "Jarrón de Miel"],
    [5, "Señorita Primavera"],
    [6, "Señor Alcalde"],
    [7, "Coraje Cholo"],
    [8, "La Huanchaquera"],
    [9, "Amor Serrano"],
    [10, "Presidente"],
    [11, "Festidanza"],
    [12, "Dulce Mónica"],
    [13, "Garbo y Salero"],
    [14, "Backus, Amigos Por Siempre"],
    [15, "Quiero volver a creer"],
    [16, "Chucuturrita"],
    [17, "Chinito Ken"],
    [18, "SoRita me Jaraneo"],
    [19, "Marinera de la Reina"],
    [20, "Blanca Gaviota"],
    [21, "Flor de Capulí"],
    [22, "Caballo Peruano de Paso"],
    [23, "Tayta Cáceres"],
    [24, "Artillero de Corazón"],
    [25, "Caballero del Mar"],
    [26, "Corazón Remendado"],
    [27, "Poeta de las Alturas"],
    [28, "Canto a la Vida"],
    [29, "Te Amo Perú"],
    [30, "Mi Sueño Alcancé"],
    // Añade aquí las siguientes marineras.
  ];

  const normalizar = texto => texto.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const inicial = titulo => titulo[0].toUpperCase() === "Ñ" ? "Ñ" : normalizar(titulo)[0].toUpperCase();
  const ordenar = new Intl.Collator("es", {sensitivity: "base"});
  obras.sort((a,b) => ordenar.compare(a[1],b[1]));
  const anterior = document.querySelector("#marineras .catalogo, #obra .work-list .catalogo");
  if (!anterior || document.getElementById("lm-catalogo")) return;

  const crear = (tipo, padre, texto) => {
    const nodo = document.createElement(tipo);
    if (texto !== undefined) nodo.textContent = texto;
    if (padre) padre.append(nodo);
    return nodo;
  };
  crear("style", document.head, `
    #lm-catalogo {color:var(--paper,#f4f0e8);border-bottom:1px solid #ffffff40;min-width:0}
    #lm-catalogo summary {display:flex;align-items:center;gap:.8rem;cursor:pointer;list-style:none;
      padding:1.2rem 0;border-top:1px solid #ffffff40;font:600 1.22rem/1.35 "Playfair Display",serif;overflow-wrap:anywhere}
    #lm-catalogo summary::-webkit-details-marker {display:none}
    #lm-catalogo summary::after {content:"+";margin-left:auto;color:var(--gold,#d7a532);font:1.6rem/1 sans-serif;transition:transform .25s}
    #lm-catalogo[open]>summary::after,#lm-catalogo details[open]>summary::after {transform:rotate(45deg)}
    #lm-catalogo>summary,#lm-catalogo summary:hover,#lm-catalogo details[open]>summary,
    #lm-catalogo figcaption {color:var(--gold,#d7a532)}
    #lm-catalogo>summary {font-size:1.55rem;padding:1.8rem 0}
    #lm-catalogo small {font:400 .85rem "DM Sans",sans-serif;color:#d4cbba}
    #lm-catalogo input {display:block;width:100%;margin:.5rem 0 1rem;padding:.75rem;
      background:var(--paper,#f4f0e8);color:#171412;font:inherit;border:0;border-radius:4px}
    #lm-catalogo button {font:inherit;font-size:.92rem;color:inherit;background:transparent;
      border:1px solid #ffffff50;border-radius:4px;padding:.3rem .6rem;min-height:36px;min-width:36px;cursor:pointer}
    #lm-catalogo button:hover,#lm-catalogo button[aria-pressed=true] {color:#171412;background:var(--gold,#d7a532)}
    #lm-catalogo :focus-visible {outline:2px solid var(--gold,#d7a532);outline-offset:3px}
    #lm-catalogo .lm-indice {display:flex;flex-wrap:wrap;gap:.35rem}
    #lm-catalogo p {margin:1rem 0;color:#d4cbba}
    #lm-catalogo figure {margin:0 0 1.6rem}
    #lm-catalogo img {display:block;width:100%;height:auto;margin-top:.5rem}
    #lm-catalogo>button {margin:1.3rem 0}
    @media (prefers-reduced-motion:no-preference) {
      #lm-catalogo[open]>div,#lm-catalogo details[open]>div {animation:lm-abrir .3s ease-out}
      @keyframes lm-abrir {from {opacity:0;transform:translateY(-8px)} to {opacity:1;transform:none}}
    }
  `);
  const catalogo = crear("details");
  catalogo.id = "lm-catalogo";
  const encabezado = crear("summary",catalogo);
  function actualizarTitulo() {
    encabezado.textContent = (catalogo.open ? "Cerrar catálogo" : "Ver catálogo") + " · " + obras.length + " marineras";
  }
  actualizarTitulo();
  catalogo.addEventListener("toggle",actualizarTitulo);
  const contenido = crear("div",catalogo);
  const etiqueta = crear("label",contenido,"Buscar por título");
  const buscar = crear("input",etiqueta);
  buscar.type = "search";
  buscar.placeholder = "Ej. Corazón Remendado";
  const indice = crear("div",contenido);
  indice.className = "lm-indice";
  indice.setAttribute("role","group");
  indice.setAttribute("aria-label","Filtrar por inicial");
  const estado = crear("p",contenido);
  estado.setAttribute("role","status");
  const lista = crear("div",contenido);

  // Comprueba las imágenes solo al abrir la obra. No muestra imágenes rotas.
  function documentos(padre,titulo,base) {
    const aviso = crear("p",padre,"Cargando documentos…");
    const tipos = [["letra","Letra"],["relato","Relato y fotografía"]];
    const faltan = [];
    let pendientes = tipos.length;
    for (const [tipo,nombre] of tipos) {
      const figura = crear("figure",padre);
      figura.hidden = true;
      crear("figcaption",figura,nombre);
      const imagen = crear("img",figura);
      imagen.alt = nombre + " de " + titulo;
      function terminar(disponible) {
        if (disponible) figura.hidden = false;
        else { figura.remove(); faltan.push(nombre); }
        if (--pendientes) return;
        if (!faltan.length) aviso.remove();
        else aviso.textContent = faltan.length === 2 ? "Documentación pendiente." : faltan[0] + " · Pendiente.";
      }
      imagen.onload = () => terminar(true);
      imagen.onerror = () => terminar(false);
      imagen.src = "imagenes/obras/marineras/" + base + "-" + tipo + ".jpg";
    }
  }
  const filas = obras.map(([numero,titulo,base]) => {
    const fila = crear("details",lista);
    const cabecera = crear("summary",fila);
    crear("span",cabecera,titulo);
    if (numero != null) crear("small",cabecera,"N.º " + numero);
    const panel = crear("div",fila);
    fila.addEventListener("toggle",() => {
      if (fila.open && !panel.childElementCount)
        documentos(panel,titulo,base || normalizar(titulo).replaceAll(" ","-"));
    });
    return {fila,titulo};
  });
  let letra = "Todas";
  const botones = ["Todas",...new Set(obras.map(o => inicial(o[1])))].map(valor => {
    const boton = crear("button",indice,valor);
    boton.type = "button";
    boton.onclick = () => { letra = valor; buscar.value = ""; filtrar(); };
    return boton;
  });
  function filtrar() {
    const consulta = normalizar(buscar.value);
    let total = 0;
    for (const {fila,titulo} of filas) {
      fila.hidden = (letra !== "Todas" && inicial(titulo) !== letra) || !normalizar(titulo).includes(consulta);
      if (!fila.hidden) total++;
    }
    botones.forEach(b => b.setAttribute("aria-pressed",String(b.textContent === letra)));
    estado.textContent = total ? total + " de " + obras.length + " marineras" : "Sin resultados. Prueba otro título.";
  }
  buscar.oninput = () => { letra = "Todas"; filtrar(); };
  filtrar();
  const cerrar = crear("button",catalogo,"Cerrar catálogo ↑");
  cerrar.type = "button";
  cerrar.onclick = () => { catalogo.open = false; encabezado.focus(); encabezado.scrollIntoView({block:"center"}); };
  anterior.replaceWith(catalogo);
})();
