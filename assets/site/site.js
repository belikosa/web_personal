// SARA ALASTUEY — interacción: filtros del índice, visor de fotos y vídeos, menú del móvil y CV.

(() => {
  // ---------- FILTROS DEL ÍNDICE ----------
  const botones = document.querySelectorAll('[data-filtro]');
  const piezas = [...document.querySelectorAll('[data-cats]')];
  const main = document.querySelector('main.piezas');
  const orden = main ? JSON.parse(main.dataset.orden || '{}') : {};
  const temas = main ? JSON.parse(main.dataset.temas || '{}') : {};

  function filtrar(cat) {
    const lista = orden[cat] || [];
    piezas.forEach((h, i) => {
      const cats = h.dataset.cats.split(' ');
      h.hidden = !(cat === 'todos' ? h.dataset.todos !== 'no' : cats.includes(cat));
      // orden propio de la categoría (p. ej. Diseño web), las demás detrás en su orden normal
      const pos = lista.indexOf(h.id);
      h.style.order = pos >= 0 ? pos : lista.length + i;
      h.setAttribute('style', (h.dataset.estilo || '') + `;order:${h.style.order}`);
    });
    // la primera pieza toma el color de la categoría, como si se abriera desde el menú,
    // y las siguientes van cambiando de color para que no haya dos iguales seguidas
    const boton = [...botones].find(b => b.dataset.filtro === cat);
    const visibles = piezas.filter(h => !h.hidden).sort((a, b) => a.style.order - b.style.order);
    if (boton && boton.dataset.tema && temas[boton.dataset.tema]) {
      const rueda = [boton.dataset.tema, ...['azul', 'blanco', 'rosa', 'amarillo', 'verde'].filter(t => t !== boton.dataset.tema)];
      visibles.forEach((h, k) => h.setAttribute('style', temas[rueda[k % rueda.length]] + `;order:${h.style.order}`));
    }
    // texto y fotos a izquierda y derecha alternando, según lo que se ve
    visibles.forEach((h, k) => h.classList.toggle('der', k % 2 === 1));
    botones.forEach(b => b.classList.toggle('on', b.dataset.filtro === cat));
    const actual = document.querySelector('.menu-actual');
    if (actual) actual.textContent = boton && cat !== 'todos' ? boton.textContent : 'Categorías';
  }

  if (botones.length) {
    botones.forEach(b => b.addEventListener('click', () => {
      const cat = b.dataset.filtro;
      history.replaceState(null, '', cat === 'todos' ? location.pathname : '#' + cat);
      filtrar(cat);
      if (main) scrollTo({ top: 0 });
    }));
    const desdeHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      filtrar([...botones].some(b => b.dataset.filtro === h) ? h : 'todos');
    };
    window.addEventListener('hashchange', desdeHash);
    desdeHash();
  }

  // ---------- MENÚ DEL MÓVIL: desplegable vertical a la derecha ----------
  const cont = document.querySelector('.menu-cont');
  if (cont) {
    const boton = cont.querySelector('.menu-boton');
    const abrir = si => { cont.classList.toggle('abierto', si); boton.setAttribute('aria-expanded', si); boton.querySelector('.menu-icono').textContent = si ? '✕' : '☰'; };
    boton.addEventListener('click', () => abrir(!cont.classList.contains('abierto')));
    cont.querySelectorAll('.menu a, .menu button').forEach(x => x.addEventListener('click', () => abrir(false)));
    document.addEventListener('click', e => { if (!cont.contains(e.target)) abrir(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
  }

  // ---------- VÍDEOS: solo se descargan y reproducen cuando están a la vista ----------
  const videos = document.querySelectorAll('video[data-src]');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entradas => {
      entradas.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) {
          if (!v.getAttribute('src')) { v.src = v.dataset.src; }
          const p = v.play(); if (p && p.catch) p.catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { rootMargin: '250px 0px' });
    videos.forEach(v => obs.observe(v));
  } else {
    videos.forEach(v => { v.src = v.dataset.src; });
  }

  // ---------- VISOR: fotos, vídeos y YouTube ----------
  // Cada elemento con data-full / data-video / data-yt es una diapositiva; data-grupo las agrupa
  // (en la portada, la galería de cada pieza). Los enlaces con data-abre="grupo" abren su galería.
  const items = [...document.querySelectorAll('[data-full], [data-video], [data-yt]')];
  if (items.length) {
    const visor = document.createElement('div');
    visor.className = 'visor';
    visor.setAttribute('role', 'dialog');
    visor.setAttribute('aria-modal', 'true');
    visor.setAttribute('aria-label', 'Galería');
    visor.innerHTML = `
      <div class="visor-top">
        <span class="visor-cont"></span>
        <button class="cerrar" type="button" aria-label="Cerrar">✕</button>
      </div>
      <div class="visor-escena">
        <div class="visor-medio"></div>
        <button class="nav ant" type="button" aria-label="Anterior">←</button>
        <button class="nav sig" type="button" aria-label="Siguiente">→</button>
      </div>
      <div class="visor-pie"><span class="visor-txt"></span><span>← → para navegar · ESC para cerrar</span></div>`;
    document.body.appendChild(visor);

    const medio = visor.querySelector('.visor-medio');
    const contador = visor.querySelector('.visor-cont');
    const txt = visor.querySelector('.visor-txt');
    let grupo = [], actual = 0, ultimoFoco = null;
    const dos = n => String(n).padStart(2, '0');
    const de = g => items.filter(x => (x.dataset.grupo || '') === g);

    function mostrar(i) {
      actual = (i + grupo.length) % grupo.length;
      const f = grupo[actual], d = f.dataset;
      if (d.video) {
        medio.innerHTML = `<video src="${d.video}" poster="${d.poster || ''}" controls autoplay playsinline loop></video>`;
      } else if (d.yt) {
        medio.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${d.yt}?autoplay=1" title="Vídeo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      } else {
        medio.innerHTML = `<img alt="">`;
        const img = medio.querySelector('img');
        img.src = d.full;
        img.alt = f.querySelector('img')?.alt || d.txt || '';
      }
      contador.textContent = `${dos(actual + 1)} / ${dos(grupo.length)}`;
      txt.textContent = d.txt || '';
      const sig = grupo[(actual + 1) % grupo.length];
      if (sig && sig.dataset.full) { const pre = new Image(); pre.src = sig.dataset.full; }
    }
    function abrir(g, i) {
      grupo = de(g);
      if (!grupo.length) return;
      ultimoFoco = document.activeElement;
      mostrar(i);
      visor.classList.add('abierto');
      document.documentElement.style.overflow = 'hidden';
      visor.querySelector('.cerrar').focus();
    }
    function cerrar() {
      visor.classList.remove('abierto');
      document.documentElement.style.overflow = '';
      medio.innerHTML = '';
      if (ultimoFoco) ultimoFoco.focus();
    }

    // en las páginas de pieza: pulsar una foto de la galería
    items.forEach(f => {
      if (f.tagName === 'SPAN') return;
      f.addEventListener('click', () => { const g = f.dataset.grupo || ''; abrir(g, de(g).indexOf(f)); });
    });
    // en la portada: la foto, el título o la flecha de una pieza abren su galería
    document.querySelectorAll('[data-abre]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      abrir(a.dataset.abre, 0);
    }));
    visor.querySelector('.cerrar').addEventListener('click', cerrar);
    visor.querySelector('.ant').addEventListener('click', () => mostrar(actual - 1));
    visor.querySelector('.sig').addEventListener('click', () => mostrar(actual + 1));
    visor.querySelector('.visor-escena').addEventListener('click', e => { if (e.target === e.currentTarget) cerrar(); });
    document.addEventListener('keydown', e => {
      if (!visor.classList.contains('abierto')) return;
      if (e.key === 'Escape') cerrar();
      if (e.key === 'ArrowLeft') mostrar(actual - 1);
      if (e.key === 'ArrowRight') mostrar(actual + 1);
    });
    // deslizar en el móvil
    let x0 = null;
    visor.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }
})();

// ---------- CV: filtros (los botones de cv.html llaman a esta función) ----------
function filtrarCV(categoria, el) {
  document.querySelectorAll('#filtro-cv button').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');
  document.querySelectorAll('#curriculum .grid-item').forEach(item => {
    item.style.display = (categoria === '*' || item.classList.contains(categoria)) ? '' : 'none';
  });
}
