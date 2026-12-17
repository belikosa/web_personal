// SARA ALASTUEY — interacción: filtros del índice, visor de fotos, vídeos y CV.

(() => {
  // ---------- FILTROS DEL ÍNDICE ----------
  const botones = document.querySelectorAll('[data-filtro]');
  const piezas = document.querySelectorAll('[data-cats]');   // pliegos y líneas de la lista

  function filtrar(cat) {
    piezas.forEach(h => {
      const cats = h.dataset.cats.split(' ');
      h.hidden = !(cat === 'todos' ? h.dataset.todos !== 'no' : cats.includes(cat));
    });
    botones.forEach(b => b.classList.toggle('on', b.dataset.filtro === cat));
  }

  if (botones.length) {
    botones.forEach(b => b.addEventListener('click', () => {
      const cat = b.dataset.filtro;
      history.replaceState(null, '', cat === 'todos' ? location.pathname : '#' + cat);
      filtrar(cat);
    }));
    const inicial = decodeURIComponent(location.hash.slice(1));
    filtrar([...botones].some(b => b.dataset.filtro === inicial) ? inicial : 'todos');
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
    // en la portada, el botón muestra la categoría elegida
    const actual = cont.querySelector('.menu-actual');
    const marcar = () => { const on = cont.querySelector('.menu .on'); actual.textContent = on && on.dataset.filtro !== 'todos' ? on.textContent : 'Categorías'; };
    cont.querySelectorAll('[data-filtro]').forEach(x => x.addEventListener('click', marcar));
    marcar();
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

  // ---------- VISOR DE FOTOS ----------
  const fotos = [...document.querySelectorAll('[data-full]')];
  if (fotos.length) {
    const visor = document.createElement('div');
    visor.className = 'visor';
    visor.setAttribute('role', 'dialog');
    visor.setAttribute('aria-modal', 'true');
    visor.setAttribute('aria-label', 'Visor de imágenes');
    visor.innerHTML = `
      <div class="visor-top">
        <span class="visor-cont"></span>
        <button class="cerrar" type="button">Cerrar ✕</button>
      </div>
      <div class="visor-escena">
        <img alt="">
        <button class="nav ant" type="button" aria-label="Anterior">←</button>
        <button class="nav sig" type="button" aria-label="Siguiente">→</button>
      </div>
      <div class="visor-pie"><span class="visor-txt"></span><span>← → para navegar · ESC para cerrar</span></div>`;
    document.body.appendChild(visor);

    const img = visor.querySelector('img');
    const cont = visor.querySelector('.visor-cont');
    const txt = visor.querySelector('.visor-txt');
    let actual = 0, ultimoFoco = null;
    const dos = n => String(n).padStart(2, '0');

    function mostrar(i) {
      actual = (i + fotos.length) % fotos.length;
      const f = fotos[actual];
      img.src = f.dataset.full;
      img.alt = f.querySelector('img')?.alt || '';
      cont.textContent = `${dos(actual + 1)} / ${dos(fotos.length)}`;
      txt.textContent = f.dataset.txt || '';
      // precarga la siguiente
      const sig = fotos[(actual + 1) % fotos.length];
      if (sig) { const pre = new Image(); pre.src = sig.dataset.full; }
    }
    function abrir(i) {
      ultimoFoco = document.activeElement;
      mostrar(i);
      visor.classList.add('abierto');
      document.documentElement.style.overflow = 'hidden';
      visor.querySelector('.cerrar').focus();
    }
    function cerrar() {
      visor.classList.remove('abierto');
      document.documentElement.style.overflow = '';
      img.removeAttribute('src');
      if (ultimoFoco) ultimoFoco.focus();
    }

    fotos.forEach((f, i) => f.addEventListener('click', () => abrir(i)));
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
