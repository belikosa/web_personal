#!/usr/bin/env node
/* =====================================================================
   build.js — genera salastuey.art a partir de data.js

   Qué hace:
     1. Lee los proyectos de data.js.
     2. Comprime las fotos (assets/img/...) a WebP en 3 tamaños
        y los vídeos (assets/video/...) a MP4 ligero + póster.
        Todo va a assets/web/. Solo procesa lo nuevo o cambiado.
     3. Genera index.html, sobre-mi.html, curriculum.html y
        una página por proyecto en proyectos/<slug>.html.

   Uso (en esta carpeta):
     npm install          (solo la primera vez)
     npm run build        (todo)
     npm run build:rapido (sin recomprimir vídeos nuevos)

   Para añadir fotos a un proyecto: mételas en su carpeta
   (la que pone en "carpetas" dentro de data.js) y vuelve a ejecutar.
   ===================================================================== */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const sharp = require('sharp');

const RAIZ = __dirname;
const SALIDA = 'assets/web';
const SIN_VIDEO = process.argv.includes('--sin-video');
const ANCHOS = [640, 1280, 2048];            // tamaños de cada foto (px de ancho)
const EXT_IMG = /\.(jpe?g|png|webp|tiff?)$/i;
const DOMINIO = 'https://salastuey.art';

// Proyectos que NO salen en "TODOS" (sí en su categoría), como en la web anterior.
const OCULTAS_EN_TODOS = ['seccion-videoclip', 'seccion-instagram'];

// Fondos de cada pieza. Se reparten en orden; una pieza puede fijar el suyo con  color: "rosa"
const TEMAS = {
  azul:     { bg: "#1f35ff", ink: "#ffffff", acento: "#3dff3d", resalte: "#3dff3d", "resalte-ink": "#0b0b0b" },
  blanco:   { bg: "#ffffff", ink: "#1f35ff", acento: "#0b0b0b", resalte: "#3dff3d", "resalte-ink": "#0b0b0b" },
  rosa:     { bg: "#ffc6f5", ink: "#0b0b0b", acento: "#1f35ff", resalte: "#ffffff", "resalte-ink": "#0b0b0b" },
  amarillo: { bg: "#f2ee1d", ink: "#0b0b0b", acento: "#1f35ff", resalte: "#ffffff", "resalte-ink": "#0b0b0b" },
  verde:    { bg: "#3dff3d", ink: "#0b0b0b", acento: "#1f35ff", resalte: "#ffffff", "resalte-ink": "#0b0b0b" },
};
// Al filtrar, la primera pieza toma el color de su categoría en el menú (como si se "abriera")
const TEMA_CATEGORIA = {
  exposiciones: "amarillo", instalacion: "azul", video: "rosa", interactividad: "verde",
  "contenido-para-terceros": "amarillo", "diseno-web": "rosa",
};
// En estas categorías cada pieza enseña una sola foto grande y al pulsarla se abre su galería
const CATS_GALERIA = ["diseno-web", "contenido-para-terceros"];
const ROTACION = ["azul", "blanco", "rosa", "amarillo"];

const CATEGORIAS = [
  ['exposiciones', 'Exposiciones'],
  ['instalacion', 'Instalación'],
  ['video', 'Vídeo'],
  ['interactividad', 'Interactividad'],
  ['contenido-para-terceros', 'Para terceros'],
  ['diseno-web', 'Diseño web'],   // sale en el menú en cuanto una pieza tenga categoria: "DISEÑO WEB"
];

// ---------------------------------------------------------------- utilidades

const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const slugify = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sinHtml = s => String(s || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const dos = n => String(n).padStart(2, '0');
const h6 = s => crypto.createHash('md5').update(s).digest('hex').slice(0, 6);
const rel = abs => path.relative(RAIZ, abs).split(path.sep).join('/');
const mb = b => (b / 1048576).toFixed(1) + ' MB';
const natural = (a, b) => a.localeCompare(b, 'es', { numeric: true, sensitivity: 'base' });

function prng(semilla) {           // aleatorio con semilla: el mismo proyecto siempre da el mismo dibujo
  let a = parseInt(h6(String(semilla)), 16) || 1;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// encuentra un archivo aunque las mayúsculas no coincidan (GitHub sí las distingue)
function encontrar(ruta) {
  const abs = path.join(RAIZ, ruta.normalize('NFC'));
  if (fs.existsSync(abs)) return abs;
  const dir = path.dirname(abs);
  if (!fs.existsSync(dir)) return null;
  const buscado = norm(path.basename(abs));
  const f = fs.readdirSync(dir).find(n => norm(n) === buscado);
  return f ? path.join(dir, f) : null;
}

const avisos = [];
const avisar = m => { avisos.push(m); console.warn('  ! ' + m); };

// ---------------------------------------------------------------- datos

let WEB = {};   // ajustes generales de data.js (const web = {...})

function cargarDatos() {
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'data.js'), 'utf8') + '\n;this.secciones = secciones; this.web = typeof web === "undefined" ? {} : web;', ctx);
  WEB = ctx.web || {};
  return ctx.secciones.map(p => {
    const cats = [].concat(p.categoria || p['categoría'] || []).map(c => slugify(c));
    const partes = String(p.subhead || '').split(/<br\s*\/?>/i).map(sinHtml).filter(Boolean);
    const anios = String(p.subhead || '').match(/(?:19|20)\d\d/g) || [];
    const titulo = p.titulo || partes[0] || p.id;
    return {
      ...p,
      slug: p.slug || slugify(titulo),
      cats,
      esBio: cats.includes('bio'),
      titulo,
      subtitulo: partes.slice(1).join(' · '),
      anio: anios[anios.length - 1] || '',
      enTodos: p.enTodos !== false && !OCULTAS_EN_TODOS.includes(p.id),
    };
  });
}

// ---------------------------------------------------------------- compresión

const MANIFEST = path.join(RAIZ, SALIDA, 'manifest.json');
let manifest = {};
try { manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')); } catch { /* primera vez */ }
const usados = new Set();   // archivos de assets/web que siguen en uso
let bytesOrig = 0, bytesWeb = 0;

function vigente(m, st, base) {
  return m && m.size === st.size && m.mtime === Math.round(st.mtimeMs) && m.base === base &&
    m.files.every(f => fs.existsSync(path.join(RAIZ, f)));
}
function apuntar(m) {
  m.files.forEach(f => { usados.add(f); bytesWeb += fs.statSync(path.join(RAIZ, f)).size; });
  bytesOrig += m.size;
}

async function procesarImagen(abs, slug) {
  const r = rel(abs);
  const st = fs.statSync(abs);
  const base = `${SALIDA}/img/${slug}/${slugify(path.parse(abs).name)}-${h6(r)}`;
  if (vigente(manifest[r], st, base)) { apuntar(manifest[r]); return manifest[r]; }

  process.stdout.write(`  foto  ${r} (${mb(st.size)}) … `);
  try {
    const meta = await sharp(abs, { failOn: 'none' }).metadata();
    const W = (meta.autoOrient && meta.autoOrient.width) || meta.width;
    const anchos = [...new Set([...ANCHOS.filter(w => w < W), Math.min(W, ANCHOS[ANCHOS.length - 1])])].sort((a, b) => a - b);
    fs.mkdirSync(path.join(RAIZ, path.dirname(base)), { recursive: true });
    const tallas = [];
    for (const w of anchos) {
      const out = `${base}-${w}.webp`;
      const info = await sharp(abs, { failOn: 'none' }).rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: w <= 640 ? 76 : 80, effort: 5, smartSubsample: true })
        .toFile(path.join(RAIZ, out));
      tallas.push({ w: info.width, h: info.height, src: out });
    }
    // huella para detectar fotos repetidas con distinto nombre
    const px = await sharp(abs, { failOn: 'none' }).rotate().grayscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer();
    let huella = '';
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) huella += px[y * 9 + x] > px[y * 9 + x + 1] ? '1' : '0';

    const big = tallas[tallas.length - 1];
    const m = { tipo: 'img', size: st.size, mtime: Math.round(st.mtimeMs), base, tallas, w: big.w, h: big.h, huella, files: tallas.map(t => t.src) };
    manifest[r] = m;
    apuntar(m);
    console.log(`${mb(m.files.reduce((s, f) => s + fs.statSync(path.join(RAIZ, f)).size, 0))}`);
    return m;
  } catch (e) {
    console.log('ERROR');
    avisar(`No se pudo procesar ${r}: ${e.message}`);
    return null;
  }
}

function ffmpeg(args) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: ['ignore', 'ignore', 'pipe'] });
  if (r.error) throw new Error('No encuentro ffmpeg (' + r.error.message + ')');
  if (r.status !== 0) throw new Error(String(r.stderr).trim().split('\n').pop());
}

async function procesarVideo(abs, slug) {
  const r = rel(abs);
  const st = fs.statSync(abs);
  const base = `${SALIDA}/video/${slug}/${slugify(path.parse(abs).name)}-${h6(r)}`;
  if (vigente(manifest[r], st, base)) { apuntar(manifest[r]); return manifest[r]; }
  if (SIN_VIDEO) { avisar(`Vídeo sin comprimir (modo rápido): ${r}`); return null; }

  process.stdout.write(`  vídeo ${r} (${mb(st.size)}) … `);
  try {
    fs.mkdirSync(path.join(RAIZ, path.dirname(base)), { recursive: true });
    const mp4 = `${base}.mp4`, poster = `${base}.webp`;
    // como mucho 1280 px por el lado largo
    const vf = "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))'";
    ffmpeg(['-i', abs, '-map', '0:v:0', '-map', '0:a:0?', '-vf', vf,
      // crf = calidad; maxrate = techo para vídeos con mucho ruido/grano (si no, pueden pesar más que el original)
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '27', '-maxrate', '2M', '-bufsize', '4M', '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '96k', '-ac', '2', path.join(RAIZ, mp4)]);
    try {
      ffmpeg(['-ss', '1', '-i', abs, '-frames:v', '1', '-vf', vf, '-c:v', 'libwebp', '-quality', '78', path.join(RAIZ, poster)]);
    } catch {
      ffmpeg(['-i', abs, '-frames:v', '1', '-vf', vf, '-c:v', 'libwebp', '-quality', '78', path.join(RAIZ, poster)]);
    }
    const meta = await sharp(path.join(RAIZ, poster)).metadata();
    const m = { tipo: 'video', size: st.size, mtime: Math.round(st.mtimeMs), base, mp4, poster, w: meta.width, h: meta.height, files: [mp4, poster] };
    manifest[r] = m;
    apuntar(m);
    console.log(mb(fs.statSync(path.join(RAIZ, mp4)).size));
    return m;
  } catch (e) {
    console.log('ERROR');
    avisar(`No se pudo procesar ${r}: ${e.message}`);
    return null;
  }
}

const distancia = (a, b) => { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d; };

// Junta todo lo que se ve en un proyecto: lo de "elementos" primero y luego el resto de sus carpetas
async function reunirMedia(p) {
  const brutos = [], creditos = [], etiquetas = [], vistos = new Set();
  for (const el of p.elementos || []) {
    if (el.tipo === 'img' || el.tipo === 'video') {
      if (/^https?:/i.test(el.src)) { brutos.push({ tipo: 'externa', src: el.src, link: el.link, alt: el.alt }); continue; }
      const abs = encontrar(el.src);
      if (!abs) { avisar(`[${p.slug}] no existe ${el.src}`); continue; }
      vistos.add(norm(abs));
      brutos.push({ tipo: el.tipo, abs, link: el.link, alt: el.alt });
    } else if (el.tipo === 'youtube') {
      const id = String(el.idVideo || el.src || '').split('embed/').pop().split('?')[0];
      brutos.push({ tipo: 'externa', src: `https://img.youtube.com/vi/${id}/hqdefault.jpg`, link: `https://youtu.be/${id}`, alt: 'Ver en YouTube' });
    } else if (el.tipo === 'box') {
      creditos.push(el.texto);
    } else if (el.tipo === 'elipse' || el.tipo === 'text-elipse') {
      etiquetas.push(el.texto);
    }
  }
  for (const c of p.carpetas || []) {
    const dir = path.join(RAIZ, c);
    if (!fs.existsSync(dir)) { avisar(`[${p.slug}] no existe la carpeta ${c}`); continue; }
    // excluir: patrones con * y ? (sin distinguir mayúsculas), p.ej. "DSC*"
    const fuera = (p.excluir || []).map(x => new RegExp('^' + x.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i'));
    fs.readdirSync(dir).filter(n => EXT_IMG.test(n) && !fuera.some(r => r.test(n))).sort(natural).forEach(n => {
      const abs = path.join(dir, n);
      if (!vistos.has(norm(abs))) { vistos.add(norm(abs)); brutos.push({ tipo: 'img', abs }); }
    });
  }

  const media = [], huellas = [];
  for (const b of brutos) {
    if (b.tipo === 'img') {
      const m = await procesarImagen(b.abs, p.slug);
      if (!m) continue;
      const rep = huellas.find(h => distancia(h.huella, m.huella) <= 3);
      if (rep) { console.log(`  = repetida, se omite: ${rel(b.abs)} (igual que ${rep.nombre})`); continue; }
      huellas.push({ huella: m.huella, nombre: rel(b.abs) });
      media.push({ ...b, m });
    } else if (b.tipo === 'video') {
      const m = await procesarVideo(b.abs, p.slug);
      if (m) media.push({ ...b, m });
    } else {
      media.push(b);
    }
  }
  // galería propia de la página de la pieza (misma selección que aliciaezpeleta.com)
  let galeria = null;
  if (p.galeria) {
    galeria = [];
    const dir = path.join(RAIZ, p.galeria);
    if (!fs.existsSync(dir)) avisar(`[${p.slug}] no existe la carpeta ${p.galeria}`);
    else for (const n of fs.readdirSync(dir).filter(n => EXT_IMG.test(n) || /\.(mp4|mov|webm)$/i.test(n)).sort(natural)) {
      const abs = path.join(dir, n);
      if (EXT_IMG.test(n)) { const m = await procesarImagen(abs, p.slug); if (m) galeria.push({ tipo: 'img', abs, m }); }
      else { const m = await procesarVideo(abs, p.slug); if (m) galeria.push({ tipo: 'video', abs, m }); }
    }
  }
  return { media, galeria, creditos, etiquetas };
}

// ---------------------------------------------------------------- piezas HTML

const estiloTema = t => Object.entries(t).map(([k, v]) => `--${k}:${v}`).join(';');

function srcset(m, base) {
  return m.tallas.map(t => `${base}${t.src} ${t.w}w`).join(', ');
}
function imagen(m, base, { sizes, alt, cls = '', eager = false }) {
  const mid = m.tallas[Math.min(1, m.tallas.length - 1)];
  return `<img${cls ? ` class="${cls}"` : ''} src="${base}${mid.src}" srcset="${srcset(m, base)}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
// cualquier elemento con imagen (foto, póster de vídeo o miniatura externa) como <img>
function miniatura(it, base, opts) {
  if (it.tipo === 'img') return imagen(it.m, base, opts);
  const src = it.tipo === 'video' ? base + it.m.poster : it.src;
  return `<img src="${esc(src)}" alt="${esc(opts.alt)}" loading="lazy" decoding="async">`;
}
const conImagen = media => media.filter(x => x.tipo === 'img' || x.tipo === 'video' || x.tipo === 'externa');
const portada = media => media.find(x => x.tipo === 'img') || conImagen(media)[0] || null;
function ogImagen(it) {
  if (!it) return '';
  if (it.tipo === 'img') return `${DOMINIO}/${it.m.tallas[Math.min(1, it.m.tallas.length - 1)].src}`;
  if (it.tipo === 'video') return `${DOMINIO}/${it.m.poster}`;
  return it.src;
}
function resumir(html, max = 330) {
  const t = sinHtml(html);
  if (t.length <= max) return t;
  return t.slice(0, t.lastIndexOf(' ', max)) + '…';
}
const etiquetaCat = c => (CATEGORIAS.find(x => x[0] === c) || [c, c])[1];
const catsTexto = p => p.cats.filter(c => c !== 'bio').map(etiquetaCat).join(' · ');

let VERSION = '1';
function head({ titulo, desc, base, og }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
${og ? `<meta property="og:image" content="${esc(og)}">\n` : ''}<meta name="theme-color" content="#3dff3d">
<link rel="icon" type="image/gif" href="${base}assets/icon/corazon.gif">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Mono:ital,wght@0,300..700;1,300..700&display=swap">
<link rel="stylesheet" href="${base}assets/site/estilos.css?v=${VERSION}">
</head>
<body>
`;
}

// barra verde + rosa
function barra(base, actual) {
  const inicio = base || './';
  const cur = k => (k === actual ? ' aria-current="page"' : '');
  const ahora = WEB.ahora && WEB.ahora.texto
    ? `<span aria-hidden="true">▶</span><a class="ahora" href="${WEB.ahora.enlace ? base + esc(WEB.ahora.enlace) : '#'}">Último proyecto: ${esc(WEB.ahora.texto)}</a>`
    : '';
  return `<header class="barra">
  <div class="a"><a href="${inicio}">Sara Alastuey</a><nav aria-label="Secciones"><a href="${inicio}"${cur('trabajos')}>Trabajos</a><a href="${base}sobre-mi.html"${cur('bio')}>Sobre mí</a><a href="${base}curriculum.html"${cur('cv')}>CV</a></nav></div>
  <div class="b">${ahora}<a class="mail" href="mailto:salastueysahun@gmail.com">salastueysahun@gmail.com</a></div>
</header>
`;
}

// menú de categorías: en la home filtra; en el resto de páginas lleva a la home filtrada
function menu(base, lista, { enHome = false, actual = "Categorías" } = {}) {
  const inicio = base || './';
  const cats = CATEGORIAS.filter(([k]) => lista.some(p => p.cats.includes(k)));
  const item = (k, t) => enHome
    ? `<button type="button" class="m-${k}${k === 'todos' ? ' on' : ''}" data-filtro="${k}"${TEMA_CATEGORIA[k] ? ` data-tema="${TEMA_CATEGORIA[k]}"` : ''}>${t}</button>`
    : `<a class="m-${k}" href="${inicio}${k === 'todos' ? '' : '#' + k}">${t}</a>`;
  // en el móvil el menú se pliega en un desplegable vertical a la derecha (botón .menu-boton)
  return `<div class="menu-cont">
<button class="menu-boton" type="button" aria-expanded="false" aria-controls="menu-cats"><span class="menu-actual">${actual}</span><span class="menu-icono" aria-hidden="true">☰</span></button>
<nav class="menu" id="menu-cats" aria-label="Categorías">
  ${item('todos', 'Todos')}${cats.map(([k, t]) => item(k, t)).join('')}<a class="m-bio" href="${base}sobre-mi.html"${actual === "Sobre mí" ? ' aria-current="page"' : ''}>Sobre mí</a><a class="m-cv" href="${base}curriculum.html">CV</a>
</nav>
</div>
`;
}

function pie(base) {
  return `<footer class="pie">
  <span>Sara Alastuey © ${new Date().getFullYear()}</span>
  <span><a href="mailto:salastueysahun@gmail.com">Email</a> · <a href="https://www.instagram.com/la.jeta/" target="_blank" rel="noopener">@la.jeta</a> · <a href="#">Arriba ↑</a></span>
</footer>
<script src="${base}assets/site/site.js?v=${VERSION}" defer></script>
</body>
</html>
`;
}

// Colocaciones de hasta 5 fotos en un pliego de proporción 16:10 (toda la pieza se ve de un vistazo).
// Cada foto se encaja SIN RECORTAR en su caja: [izquierda %, arriba %, ancho %, alto %] del pliego
const PLIEGO = 16 / 10;
// Portada colocada a mano (maqueta de Sara): [foto, izquierda %, arriba (% del ancho), ancho %].
// Fuera de 0–100 la foto se sale del bloque de fotos y cae debajo del texto.
const PORTADA = {
  "veo-veo": [[3, 23.8, 0, 27.2], [1, 61.9, 4.7, 29], [0, 0.1, 21.6, 55.9], [2, 76, 37.5, 34.4]],
  "residencia-pluto": [[0, 14, 3.2, 46.8], [1, 71.8, 9.4, 18.7], [2, -44.7, 54.1, 20.3], [3, -16.9, 43.8, 14.4]],
  "tu-primer-millon": [[0, 0.1, 24.1, 46.5], [1, 63.8, 4.1, 24.4], [3, 64.4, 44.7, 40.6], [2, 117.5, 55.3, 30]],
  "digital-entities": [[0, 22.3, 0.1, 23.4], [1, 60.1, 11.4, 31.5], [2, 6.7, 45.4, 31.9], [3, 52, 43.2, 30.3], [4, 91.6, 55.1, 31.2]],
  "xenogenesis": [[3, -6, 0.1, 31.9], [1, 34.3, 10.1, 55], [2, -17.5, 45.4, 40.3]],
  "plant-spectra": [[0, 9.3, 2.5, 37.5], [3, 61.1, 14, 44.8], [2, 40.1, 44.2, 34.1]],
  "dosis": [[0, -9.7, 12.6, 39.8], [1, 37, 1.3, 58.4], [2, 0, 43, 36], [3, 42.9, 39.6, 30]],
};
function mosaicoAMano(p, n, base, href) {
  const todas = conImagen(p.datos.media);
  const items = PORTADA[p.slug].filter(([k]) => todas[k]).sort((a, b) => a[0] - b[0]);
  // alto del bloque (en fracción del ancho): lo que pida la foto que más baje, mínimo 16:10
  const alto = Math.max(1 / PLIEGO, ...items.map(([k, , y, w]) => (y + w / proporcion(todas[k])) / 100));
  const r2 = x => Math.round(x * 100) / 100;
  return { alto, html: items.map(([k, x, y, w]) => `<figure style="left:${x}%;top:${r2(y / 100 / alto * 100)}%;width:${w}%"><a href="${href}" tabindex="-1">${miniatura(todas[k], base, { sizes: '(max-width: 600px) 50vw, 30vw', alt: `${p.titulo}, imagen ${k + 1}` })}<span class="n">${n}-${k + 1}</span></a></figure>`).join('\n      ') };
}

// cuando una foto baja debajo del texto, las otras 4 se reparten así
const MOSAICOS4 = [
  [[0, 0, 46, 54], [52, 6, 48, 58], [10, 62, 38, 38], [58, 70, 32, 30]],
  [[0, 8, 58, 62], [64, 0, 36, 46], [62, 54, 38, 46], [8, 76, 32, 24]],
  [[14, 0, 40, 56], [60, 12, 40, 54], [0, 64, 36, 36], [44, 68, 30, 32]],
];
const MOSAICOS = [
  [[0, 0, 40, 46], [46, 0, 54, 62], [4, 54, 32, 46], [42, 68, 30, 32], [76, 70, 24, 30]],
  [[0, 4, 56, 60], [62, 0, 38, 44], [64, 52, 34, 48], [2, 70, 30, 30], [36, 70, 24, 30]],
  [[10, 0, 38, 50], [54, 8, 46, 54], [0, 58, 30, 42], [34, 60, 32, 40], [70, 70, 30, 30]],
];
const proporcion = it => (it.m && it.m.w && it.m.h) ? it.m.w / it.m.h : 4 / 3;

function mosaico(p, n, base, href, fuera = -1) {
  const fotos = conImagen(p.datos.media).slice(0, 5).map((it, k) => [it, k]).filter(([, k]) => k !== fuera);
  const plan = (fotos.length === 4 ? MOSAICOS4 : MOSAICOS)[(n - 1) % MOSAICOS.length];
  const r2 = x => Math.round(x * 100) / 100;
  return fotos.map(([it, k], j) => {
    const [x, y, w, h] = plan[j];
    const r = proporcion(it);
    const ancho = Math.min(w, h / PLIEGO * r);          // % del ancho del pliego
    const alto = ancho / r * PLIEGO;                     // % del alto del pliego
    const izq = x + (w - ancho) / 2, arriba = y + (h - alto) / 2;
    return `<figure style="left:${r2(izq)}%;top:${r2(arriba)}%;width:${r2(ancho)}%"><a href="${href}" tabindex="-1">${miniatura(it, base, { sizes: '(max-width: 600px) 50vw, 30vw', alt: `${p.titulo}, imagen ${k + 1}` })}<span class="n">${n}-${k + 1}</span></a></figure>`;
  }).join('\n      ') + (fuera >= 0 ? (() => { const it = conImagen(p.datos.media)[fuera]; return `\n      <figure class="solo-movil"><a href="${href}" tabindex="-1">${miniatura(it, base, { sizes: '90vw', alt: `${p.titulo}, imagen ${fuera + 1}` })}<span class="n">${n}-${fuera + 1}</span></a></figure>`; })() : '');
}

// Diseño web y Para terceros: una sola foto grande que abre la galería
function fotoGrande(p, base, href) {
  // piezas de reels (vídeos en vertical): tres vídeos que se mueven, uno al lado del otro
  const reels = p.datos.media.filter(it => it.tipo === 'video' && it.m.h > it.m.w).slice(0, 3);
  if (reels.length === 3) {
    const r2 = x => Math.round(x * 100) / 100;
    const ancho = 31, hueco = 3.5;
    return reels.map((it, k) => {
      const alto = ancho * it.m.h / it.m.w * PLIEGO;   // % del alto del bloque
      return `<figure class="grande reel" style="left:${r2(k * (ancho + hueco))}%;top:${r2(Math.max(0, (100 - alto) / 2))}%;width:${ancho}%"><a href="${href}" data-abre="${p.slug}" aria-label="Ver la galería de ${esc(p.titulo)}"><video data-src="${base}${it.m.mp4}" poster="${base}${it.m.poster}" width="${it.m.w}" height="${it.m.h}" muted loop playsinline preload="none"></video><span class="n">${p.n}-${k + 1}</span></a></figure>`;
    }).join('\n      ');
  }
  const it = conImagen(p.datos.media)[0];
  if (!it) return '';
  const r = it.tipo === 'externa' ? 16 / 9 : proporcion(it);
  const ancho = Math.min(100, 100 / PLIEGO * r), alto = ancho / r * PLIEGO;
  const r2 = x => Math.round(x * 100) / 100;
  return `<figure class="grande" style="left:${r2((100 - ancho) / 2)}%;top:${r2((100 - alto) / 2)}%;width:${r2(ancho)}%"><a href="${href}" data-abre="${p.slug}" aria-label="Ver la galería de ${esc(p.titulo)}">${miniatura(it, base, { sizes: '(max-width: 600px) 100vw, 55vw', alt: p.titulo })}<span class="n">${p.n}-1</span></a></figure>`;
}

// Lo que enseña el visor al abrir la galería de una pieza desde la portada (no se ve en la página)
function grupoOculto(p, base) {
  const items = p.datos.media.map((it, k) => {
    const txt = ` data-grupo="${p.slug}" data-txt="${esc(p.titulo)} — ${p.n}-${k + 1}"`;
    if (it.tipo === 'img') return `<span data-full="${base}${it.m.tallas[it.m.tallas.length - 1].src}"${txt}></span>`;
    if (it.tipo === 'video') return `<span data-video="${base}${it.m.mp4}" data-poster="${base}${it.m.poster}"${txt}></span>`;
    const yt = /youtu\.?be/.test(it.link || '') ? String(it.link).split(/youtu\.be\/|v=|embed\//).pop().split(/[?&]/)[0] : '';
    return yt ? `<span data-yt="${esc(yt)}"${txt}></span>` : `<span data-full="${esc(it.src)}"${txt}></span>`;
  });
  return `<div class="grupo" hidden>${items.join('')}</div>`;
}

// Ficha completa de una pieza: cabecera + todo el texto + galería
function ficha(p, base, { navSup = '', nivel = 'h1', num = '', bio = false } = {}) {
  const { creditos, etiquetas } = p.datos;
  const media = p.datos.galeria || p.datos.media;
  const nImg = media.filter(x => x.tipo === 'img').length;
  const nVid = media.filter(x => x.tipo === 'video').length;
  const pref = num ? `${num}-` : '';
  let i = 0;
  const flex = it => { const r = it.tipo === 'externa' ? 16 / 9 : proporcion(it); return ` style="flex:${r.toFixed(3)} 1 ${Math.round(r * 210)}px"`; };
  const figuras = media.map(it => {
    const nn = pref + (++i);
    const txt = `${p.titulo} — ${nn}`;
    if (it.tipo === 'img') {
      return `<figure${flex(it)}><button class="marco" type="button" data-full="${base}${it.m.tallas[it.m.tallas.length - 1].src}" data-txt="${esc(txt)}" aria-label="Ampliar imagen ${nn}">${imagen(it.m, base, { sizes: '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw', alt: it.alt || `${p.titulo}, imagen ${nn}` })}</button><figcaption><b>${nn}</b></figcaption></figure>`;
    }
    if (it.tipo === 'video') {
      const enlace = it.link ? `<a href="${esc(it.link)}" target="_blank" rel="noopener">${esc(it.alt || 'Ver publicación')} ↗</a>` : '<span>Vídeo</span>';
      return `<figure${flex(it)}><div class="marco"><video data-src="${base}${it.m.mp4}" poster="${base}${it.m.poster}" width="${it.m.w}" height="${it.m.h}" muted loop playsinline controls preload="none"></video></div><figcaption><b>${nn}</b>${enlace}</figcaption></figure>`;
    }
    const enYT = /youtu/.test(it.link || '');
    return `<figure${flex(it)}><a class="marco externo" data-txt="${enYT ? 'Ver en YouTube' : 'Abrir enlace'}" href="${esc(it.link || it.src)}" target="_blank" rel="noopener"><img src="${esc(it.src)}" alt="${esc(it.alt || p.titulo)}" loading="lazy" decoding="async"></a><figcaption><b>${nn}</b><span>${esc(it.alt || '')}</span></figcaption></figure>`;
  }).join('\n    ');

  const resumen = [nImg && `${nImg} ${nImg === 1 ? 'imagen' : 'imágenes'}`, nVid && `${nVid} ${nVid === 1 ? 'vídeo' : 'vídeos'}`].filter(Boolean).join(' · ');
  const cabecera = `<header class="ficha">
    ${navSup}
    <${nivel} class="titular">${num && !bio ? num + '. ' : ''}${esc(p.titulo)}</${nivel}>
    ${p.subtitulo ? `<p class="meta marca">${esc(p.subtitulo)}</p>` : ''}
  </header>`;
  const descs = p.descripciones || [];
  const parrafo = (d, k) => k % 2 ? `<p>${d}</p>` : `<p class="resalte"><span>${partir(d)}</span></p>`;

  if (bio) return `${cabecera}
  <section class="cuerpo">
    <div class="desc">
      ${descs.map((t, k) => k % 2 ? `<p>${t}</p>` : `<p class="resalte"><span>${partir(t)}</span></p>`).join('\n      ')}
    </div>
    <aside class="lado">
      ${media[0] && media[0].tipo === 'img' ? `<div class="foto-bio" style="width:${proporcion(media[0]) < 1 ? 230 : 320}px"><figure><button class="marco" type="button" data-full="${base}${media[0].m.tallas[media[0].m.tallas.length - 1].src}" data-txt="${esc(p.titulo)}" aria-label="Ampliar foto">${imagen(media[0].m, base, { sizes: '(max-width: 700px) 70vw, 320px', alt: media[0].alt || p.titulo })}</button>${etiquetas.map(e => `<span class="etiqueta">${sinHtml(e)}</span>`).join(' ')}</figure>
      ${creditos.length ? `<ol class="creditos pie-foto">${creditos.map(c => `<li>${sinHtml(c)}</li>`).join('')}</ol>` : ''}</div>` : ''}
    </aside>
  </section>`;

  // Página de pieza: título · párrafo resaltado a todo lo ancho · fotos · resto del texto
  // (con "Fotografía por…" al final) · participantes y herramientas
  const esFoto = c => /^(FOTOGRAF|V[IÍ]DEO)/i.test(sinHtml(c));
  const fotoPor = creditos.filter(esFoto).map(c => frase(sinHtml(c)));
  const equipo = creditos.filter(c => !esFoto(c));
  const resto = descs.slice(1).map(d => `<p>${d}</p>`);
  if (fotoPor.length) resto.push(`<p class="foto-por">${esc(fotoPor.join(' '))}</p>`);
  return `${cabecera}
  ${descs[0] ? `<section class="entrada"><p>${descs[0]}</p></section>` : ''}
  ${media.length ? `<section class="galeria" aria-label="Fotos de ${esc(p.titulo)}">
    ${figuras}
    <span class="relleno" aria-hidden="true"></span>
  </section>` : ''}
  ${resto.length ? `<section class="cuerpo"><div class="desc">
      ${resto.join('\n      ')}
  </div></section>` : ''}
  ${equipo.length || p.tecnica || etiquetas.length ? `<section class="datos">
    ${equipo.length ? `<div><h2>Participan</h2><ul>${equipo.map(c => `<li>${sinHtml(c).replace(/^PARTICIPAN\s*/i, '')}</li>`).join('')}</ul></div>` : ''}
    ${p.tecnica ? `<div><h2>Herramientas</h2><p>${esc(p.tecnica)}</p></div>` : ''}
    ${etiquetas.length ? `<div>${etiquetas.map(e => `<span class="etiqueta">${sinHtml(e)}</span>`).join(' ')}</div>` : ''}
  </section>` : ''}`;
}

// "FOTOGRAFÍA Y VÍDEO POR NACHO ERRANDO Y JESUS PONCE." -> "Fotografía y vídeo por Nacho Errando y Jesus Ponce."
// un salto doble dentro de un párrafo resaltado deja una línea vacía resaltada: se parte en dos párrafos
const partir = s => String(s).replace(/(\s*<br\s*\/?>\s*){2,}/gi, '</span></p><p class="resalte"><span>');

function frase(s) {
  const t = s.toLowerCase();
  const k = t.indexOf(' por ');
  const nombres = k < 0 ? '' : t.slice(k + 5).replace(/(^|[\s(])([a-záéíóúñ])/g, (m, a, l) => a + l.toUpperCase()).replace(/ (Y|De|Del|La|Las|Los) /g, m => m.toLowerCase());
  const inicio = k < 0 ? t : t.slice(0, k + 5);
  return inicio.charAt(0).toUpperCase() + inicio.slice(1) + nombres;
}

// ---------------------------------------------------------------- páginas

function paginaProyecto(p, i, lista) {
  const base = '../';
  const ant = lista[(i - 1 + lista.length) % lista.length];
  const sig = lista[(i + 1) % lista.length];
  const vecino = (q, cls, txt) => `<a class="vecino tema ${cls}" href="${q.slug}.html" style="${estiloTema(q.tema)}"><span class="marca">${txt}</span><span class="titular">${q.n}. ${esc(q.titulo)}</span></a>`;
  const navSup = `<div class="nav-sup marca"><a href="../#${p.slug}">← Trabajos</a><span>${dos(p.n)} / ${dos(lista.length)}</span></div>`;
  return head({ titulo: `${p.titulo} — Sara Alastuey`, desc: resumir((p.descripciones || [])[0], 180), base, og: ogImagen(portada(p.datos.media)) }) +
    barra(base, 'trabajos') + menu(base, lista) +
    `<main class="tema" style="${estiloTema(p.tema)}">
  ${ficha(p, base, { navSup, num: p.n })}
</main>
<nav class="vecinos" aria-label="Más piezas">
  ${vecino(ant, 'ant', '← Anterior')}
  ${vecino(sig, 'sig', 'Siguiente →')}
</nav>
` + pie(base);
}

// Qué foto (índice) baja debajo del texto en cada pieza; -1 = ninguna
const BAJA_FOTO = [4, -1, 2, 3, -1, 4, 2, -1, 3];

// Resumen resaltado en la portada: alternando a saltos (sí, no, no, sí, no…)
const RESALTE_PORTADA = [1, 0, 0, 1, 0, 1, 0, 0, 1, 0];

function paginaIndice(lista, bios) {
  const base = '';
  const attrs = p => `data-cats="${p.cats.join(' ')}"${p.enTodos ? '' : ' data-todos="no"'}`;
  const piezas = lista.map((p, i) => {
    const href = `proyectos/${p.slug}.html`;
    const enGaleria = p.cats.some(c => CATS_GALERIA.includes(c));
    const abre = enGaleria ? ` data-abre="${p.slug}"` : '';
    const fotos = conImagen(p.datos.media);
    // a veces una de sus fotos baja debajo del texto, para que no quede todo tan ordenado
    const aMano = !enGaleria && PORTADA[p.slug] ? mosaicoAMano(p, p.n, base, href) : null;
    const fuera = !aMano && !enGaleria && fotos.length >= 5 && BAJA_FOTO[i % BAJA_FOTO.length] >= 0 ? BAJA_FOTO[i % BAJA_FOTO.length] : -1;
    const extra = fuera >= 0
      ? `<figure class="extra" style="width:${proporcion(fotos[fuera]) < 1 ? 36 : 56}%;margin-left:${[22, 8, 34][(p.n - 1) % 3]}%"><a href="${href}" tabindex="-1">${miniatura(fotos[fuera], base, { sizes: '(max-width: 600px) 50vw, 20vw', alt: `${p.titulo}, imagen ${fuera + 1}` })}<span class="n">${p.n}-${fuera + 1}</span></a></figure>`
      : '';
    return `<section class="pieza tema${i % 2 ? ' der' : ''}${enGaleria ? ' en-galeria' : ''}" id="${p.slug}" ${attrs(p)} style="${estiloTema(p.tema)}" data-estilo="${estiloTema(p.tema)}">
    <div class="texto">
      <p class="num">${p.n}.</p>
      <h2 class="titular"><a href="${href}"${abre}>${esc(p.titulo)}</a></h2>
      ${p.subtitulo ? `<p class="meta marca">${esc(p.subtitulo)}</p>` : ''}
      ${RESALTE_PORTADA[i % RESALTE_PORTADA.length] ? `<p class="resumen resalte"><span>${esc(resumir((p.descripciones || [])[0]))}</span></p>` : `<p class="resumen">${esc(resumir((p.descripciones || [])[0]))}</p>`}
      <a class="ver" href="${href}"${abre} aria-label="Ver ${esc(p.titulo)}">→</a>
      ${extra}
    </div>
    <div class="mosaico"${aMano ? ` style="aspect-ratio:1 / ${Math.round(aMano.alto * 1000) / 1000}"` : ''}>
      ${enGaleria ? fotoGrande(p, base, href) : aMano ? aMano.html : mosaico(p, p.n, base, href, fuera)}
    </div>
    ${enGaleria ? grupoOculto(p, base) : ''}
  </section>`;
  }).join('\n  ');

  const presentacion = WEB.presentacion || (bios[0] ? sinHtml(bios[0].descripciones[0]) : '');
  return head({ titulo: 'Sara Alastuey', desc: resumir(presentacion, 180), base, og: ogImagen(portada(lista[0].datos.media)) }) +
    barra(base, 'trabajos') + menu(base, lista, { enHome: true }) +
    `<main class="piezas" data-orden="${esc(JSON.stringify(WEB.orden || {}))}" data-temas="${esc(JSON.stringify(Object.fromEntries(Object.entries(TEMAS).map(([k, t]) => [k, estiloTema(t)]))))}">
  <h1 class="oculto">Sara Alastuey — instalación, vídeo e interactividad</h1>
  ${piezas}
</main>
` + pie(base);
}

function paginaBio(bios, lista) {
  const base = '';
  const bloques = bios.map((p, i) => `<section class="tema bio-bloque" id="${p.slug}" style="${estiloTema(p.tema)}">
  ${ficha(p, base, { nivel: i === 0 ? 'h1' : 'h2', bio: true, num: i + 1 })}
</section>`).join('\n');
  return head({ titulo: 'Sobre mí — Sara Alastuey', desc: bios[0] ? resumir(bios[0].descripciones[0], 180) : '', base, og: bios[0] ? ogImagen(portada(bios[0].datos.media)) : '' }) +
    barra(base, 'bio') + menu(base, lista, { actual: "Sobre mí" }) + `<main>\n${bloques}\n</main>\n` + pie(base);
}

function paginaCV(lista) {
  const base = '';
  const cv = fs.readFileSync(path.join(RAIZ, 'cv.html'), 'utf8');
  return head({ titulo: 'CV — Sara Alastuey', desc: 'Currículum de Sara Alastuey: experiencia, formación, exposiciones, reconocimientos, artículos y charlas.', base, og: '' }) +
    barra(base, 'cv') + menu(base, lista) +
    `<main class="tema" style="${estiloTema(TEMAS.azul)}">
  <h1 class="oculto">Currículum de Sara Alastuey</h1>
  <section class="cv">
${cv}
  </section>
</main>
` + pie(base);
}

// ---------------------------------------------------------------- limpieza

function limpiarHuerfanos() {
  let borrados = 0;
  const recorrer = dir => {
    if (!fs.existsSync(dir)) return;
    for (const n of fs.readdirSync(dir)) {
      const abs = path.join(dir, n);
      if (fs.statSync(abs).isDirectory()) { recorrer(abs); if (!fs.readdirSync(abs).length) fs.rmdirSync(abs); continue; }
      if (!usados.has(rel(abs))) { fs.unlinkSync(abs); borrados++; }
    }
  };
  recorrer(path.join(RAIZ, SALIDA, 'img'));
  recorrer(path.join(RAIZ, SALIDA, 'video'));
  for (const k of Object.keys(manifest)) if (!manifest[k].files.every(f => usados.has(f))) delete manifest[k];
  return borrados;
}

// ---------------------------------------------------------------- principal

(async () => {
  const t0 = Date.now();
  VERSION = h6(fs.readFileSync(path.join(RAIZ, 'assets/site/estilos.css')) + fs.readFileSync(path.join(RAIZ, 'assets/site/site.js')));

  const secciones = cargarDatos();
  const bios = secciones.filter(p => p.esBio);
  const lista = secciones.filter(p => !p.esBio);

  lista.forEach((p, i) => { p.n = i + 1; p.tema = TEMAS[p.color] || TEMAS[ROTACION[i % ROTACION.length]]; });
  bios.forEach((p, i) => { p.tema = TEMAS[p.color] || TEMAS[['blanco', 'rosa'][i % 2]]; });

  for (const p of secciones) {
    console.log(`\n▸ ${p.titulo}`);
    p.datos = await reunirMedia(p);
  }

  const escribir = (archivo, html) => {
    fs.mkdirSync(path.dirname(path.join(RAIZ, archivo)), { recursive: true });
    fs.writeFileSync(path.join(RAIZ, archivo), html);
  };

  // páginas de proyecto (y quita las de proyectos que ya no existen)
  const dirP = path.join(RAIZ, 'proyectos');
  if (fs.existsSync(dirP)) {
    const vivos = new Set(lista.map(p => p.slug + '.html'));
    fs.readdirSync(dirP).filter(n => n.endsWith('.html') && !vivos.has(n)).forEach(n => fs.unlinkSync(path.join(dirP, n)));
  }
  lista.forEach((p, i) => escribir(`proyectos/${p.slug}.html`, paginaProyecto(p, i, lista)));
  escribir('index.html', paginaIndice(lista, bios));
  escribir('sobre-mi.html', paginaBio(bios, lista));
  // la dirección antigua lleva a la nueva
  escribir('bio.html', `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><title>Sobre mí — Sara Alastuey</title><link rel="canonical" href="${DOMINIO}/sobre-mi.html"><meta http-equiv="refresh" content="0; url=sobre-mi.html"></head><body><a href="sobre-mi.html">Sobre mí</a></body></html>\n`);
  escribir('curriculum.html', paginaCV(lista));

  const borrados = limpiarHuerfanos();
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));

  console.log(`\n✔ ${lista.length} proyectos + index, bio y curriculum generados en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  console.log(`  Originales usados: ${mb(bytesOrig)}  →  versión web: ${mb(bytesWeb)}`);
  if (borrados) console.log(`  ${borrados} archivos viejos de assets/web borrados`);
  if (avisos.length) console.log(`\n${avisos.length} aviso(s):\n  - ` + avisos.join('\n  - '));
})().catch(e => { console.error(e); process.exit(1); });
