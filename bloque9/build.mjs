// Bloque 9 — Regalos de última hora (17 al 23 de diciembre de 2026).
// Reprogramado el 16 dic: los posts del 13, 14 y 15 fueron otras piezas (regalo listo, Ayala Brut Majeur, horarios de fin de año),
// así que el bloque se comprime a siete días. Sale Tierra Adentro (pedido de Sabrina) y entra Serra Ferdinandea Rosso;
// sale Philipponnat (Champagne ya publicado el 14 con Ayala; el vino del día obliga a abrir botella y la casa cambió la etiqueta a «Réserve Perpétuelle»).
// Las cuatro fichas de producto son también «El vino del día»: se catan en la boutique el día de su post.
// Alterna fondo en posts seguidos: 17 navy · 18 olivo · 19 crema · 20 navy · 21 terracota · 22 crema · 23 terracota.
// Fotos: packshots oficiales de cada productor (lacrema.com, terradeasorei.com, Jackson Family Wines/The Key para Tenuta di Arceno,
// serraferdinandea.com), fondo recortado con rembg isnet-general-use → bloque9/fotos/<SKU>-<nombre>.png. Vidrio oscuro: fondo claro.
// Fichas: productor (ver manifest.json → fuentes). Sin añadas ni puntuaciones.
// Uso: node bloque9/build.mjs → bloque9/disenos/*.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, S, TIENDA, TEMAS, lock, lockCrema, lockTema, rule, ruleTema, page, pageCrema, pageTema, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'disenos');
const img = (n) => `data:image/png;base64,${readFileSync(path.join(DIR, `fotos/${n}.png`)).toString('base64')}`;
const pie = (izq, der) => `<div class="foot"><span>${izq}</span><b>${der}</b></div>`;
const SERIE = 'Regalos de última hora';

const portada = (size, { eyebrow, titular, texto, cierre }, top = 0, bottom = 0) => page(size, 'mid', `
    <div style="height:${top}px"></div>${lock}
    <div class="grow"></div>
    <div class="eyebrow">${eyebrow}</div>
    <div class="h" style="font-size:${size === S ? 128 : 118}px;margin-top:40px">${titular}</div>
    <div style="height:54px"></div>${rule}<div style="height:46px"></div>
    <div class="p">${texto}</div>
    <div class="grow"></div>
    <div class="foot" style="justify-content:center"><b>${cierre}</b></div><div style="height:${bottom}px"></div>`);

// Lámina de tabla: navy por defecto; con fondo = 'olivo' | 'burdeos' | 'terracota' usa la paleta extendida.
const tabla = (eyebrow, titular, filas, pieHtml, tam = 92, fondo = null) => {
  const body = `
    ${fondo ? lockTema(fondo) : lock}
    <div style="height:56px"></div>
    <div class="eyebrow">${eyebrow}</div>
    <div class="h" style="font-size:${tam}px;margin-top:26px">${titular}</div>
    <div class="grow"></div>
    <div class="tbl">${filas}</div>
    <div class="grow"></div>
    ${pieHtml}`;
  return fondo ? pageTema(P, fondo, '', body) : page(P, '', body);
};
const pasos = (xs) => xs.map(([n, t]) => `<div class="tr" style="justify-content:flex-start;gap:36px;padding:24px 0"><span class="n">${n}</span><span class="t" style="font-size:38px">${t}</span></div>`).join('');
const pares = (xs, fv = 36) => xs.map(([k, v]) => `<div class="tr" style="padding:22px 0"><span class="k">${k}</span><span class="v" style="font-size:${fv}px">${v}</span></div>`).join('');

// Ficha de producto: crema o terracota (botellas de vidrio oscuro)
const ficha = (fondo, { foto, nombre, cursiva, sub, texto, maridaje, pieIzq, pieDer }) => {
  const crema = fondo === 'crema';
  const lk = crema ? lockCrema : lockTema(fondo), rl = crema ? rule : ruleTema(fondo);
  const oro = crema ? '#A8843A' : TEMAS[fondo].ac;
  const body = `
    ${lk}
    <div style="height:40px"></div>
    <div class="eyebrow">El vino del día · ${SERIE}</div>
    <div style="display:flex;gap:48px;align-items:center;flex:1;margin-top:6px">
      <img src="${img(foto)}" style="height:740px;margin-left:10px;filter:drop-shadow(0 18px 22px rgba(26,41,84,.22))">
      <div style="flex:1">
        <div class="h" style="font-size:66px">${nombre}<i>${cursiva}</i></div>
        <div class="q" style="margin-top:14px;font-size:30px">${sub}</div>
        <div style="height:26px"></div>${rl}<div style="height:24px"></div>
        <div class="p" style="font-size:32px">${texto}</div>
        <div style="height:26px"></div>
        <div class="eyebrow" style="font-size:18px">Para la mesa</div>
        <div class="q" style="font-size:29px;margin-top:10px">${maridaje}</div>
        <div style="height:30px"></div>
        <div class="tbl"><div class="tr" style="padding:18px 0"><span class="k">Solo hoy</span><span class="v" style="font-size:38px;font-style:italic;color:${oro};white-space:nowrap">Cata en la boutique</span></div></div>
      </div>
    </div>
    ${pie(pieIzq, pieDer)}`;
  return crema ? pageCrema(P, '', body) : pageTema(P, fondo, '', body);
};

const storyPortada = (eyebrow, titular, texto, cierre) => portada(S, { eyebrow, titular, texto, cierre }, 130, 250);

await render({
  // Jue 17 · Portada + pasos (carrusel, navy)
  'regalos-01': [P, portada(P, { eyebrow: SERIE, titular: 'Todavía<i>llegas a tiempo.</i>', texto: 'Una botella bien elegida, envuelta y con tarjeta escrita a mano. Lista el mismo día.', cierre: 'Desliza →' })],
  'regalos-02': [P, tabla(SERIE, 'Tres pasos<i>y listo.</i>', pasos([
    ['01', 'Elige la botella<br>o deja que te la propongamos'],
    ['02', 'La envolvemos y escribimos<br>la tarjeta a mano, sin costo'],
    ['03', 'Recógela en la boutique<br>o pídela en v612.mx'],
  ]), pie('Lunes a sábado · 10:00 — 20:00', '02 / 02'), 100)],
  'story-regalos': [S, storyPortada(SERIE, 'Todavía<i>llegas a tiempo.</i>', 'Botella, envoltura y tarjeta a mano, listas el mismo día.', 'Nuevo post · Regalos de última hora')],

  // Vie 18 · Guía por presupuesto (olivo)
  'presupuesto': [P, tabla(SERIE, 'Un regalo<i>para cada presupuesto.</i>', pares([
    ['Menos de $600', 'Albariño Terra de Asorei<br>Tapiz Classic Malbec<br>Prosecco Martellozzo'],
    ['$600 a $1,000', 'Serra Ferdinandea Rosso<br>Parajes de César Márquez<br>Chablis Icauna'],
    ['Más de $1,000', 'Pinot Noir La Crema<br>Chianti Classico Tenuta di Arceno<br>Champagne Philipponnat'],
  ], 34), pie('Todos en boutique · ' + TIENDA.sitio, TIENDA.ig), 88, 'olivo')],

  // Sáb 19 · La Crema (crema)
  'la-crema': [P, ficha('crema', { foto: '155JWPN-la-crema-sonoma-pinot-noir', nombre: 'La Crema', cursiva: 'Pinot Noir', sub: 'Sonoma Coast · California, EUA',
    texto: 'Cereza roja, granada y ciruela, con taninos suaves y una especia tostada muy sutil. Elegante y fácil de querer.',
    maridaje: 'Pavo, pierna al horno, salmón, pato.', pieIzq: 'Hoy de 10:00 a 20:00', pieDer: 'El tinto del 24' })],

  // Dom 20 · La mesa del 24 (navy)
  'mesa-24': [P, tabla('La mesa del 24', 'Un vino<i>para cada platillo.</i>', pares([
    ['Para brindar', 'Champagne Philipponnat'],
    ['Pavo o pierna', 'Pinot Noir La Crema'],
    ['Bacalao y mariscos', 'Albariño Terra de Asorei'],
    ['Romeritos y mole', 'Serra Ferdinandea Rosso'],
    ['Cordero y carnes rojas', 'Chianti Classico Tenuta di Arceno'],
  ], 38), pie('Pide para recoger · ' + TIENDA.sitio, TIENDA.ig), 92)],

  // Lun 21 · Terra de Asorei (terracota)
  'asorei': [P, ficha('terracota', { foto: '257ASOREI-terra-de-asorei-albarino', nombre: 'Terra de Asorei', cursiva: 'Albariño sobre lías', sub: 'DO Rías Baixas · Val do Salnés, Galicia',
    texto: 'Seis familias bodegueras de Cambados en una sola bodega. Cien por ciento Albariño, seis meses sobre sus lías: cítricos, hierbas y durazno, fresco y con cuerpo.',
    maridaje: 'Bacalao, ceviche, almeja chocolata, mariscos.', pieIzq: 'Hoy de 10:00 a 20:00', pieDer: 'El blanco del 24' })],

  // Mar 22 · Serra Ferdinandea (crema) — «faltan dos días»
  'serra': [P, ficha('crema', { foto: 'SERRAROUGE-serra-ferdinandea-rosso', nombre: 'Serra Ferdinandea', cursiva: 'Rosso', sub: 'Nero d’Avola y Syrah · DOC Sicilia, Agrigento',
    texto: 'Viñedo orgánico de las familias Oddo y Planeta. Cacao, pimienta blanca, enebro y orégano siciliano; denso y con un final fresco.',
    maridaje: 'Romeritos, mole, pierna adobada, carnes asadas.', pieIzq: 'Hoy de 10:00 a 20:00', pieDer: 'Faltan dos días' })],
  'story-dos-dias': [S, storyPortada(SERIE, 'Faltan<i>dos días.</i>', 'Botella, envoltura y tarjeta a mano, listas el mismo día. Pide para recoger.', 'Hoy y mañana · 10:00 — 20:00')],

  // Mié 23 · Tenuta di Arceno (terracota)
  'arceno': [P, ficha('terracota', { foto: '130TENUCLA-tenuta-di-arceno-chianti-classico', nombre: 'Tenuta di Arceno', cursiva: 'Chianti Classico', sub: 'DOCG Chianti Classico · Castelnuovo Berardenga, Toscana',
    texto: 'Sangiovese de las parcelas más frescas de la finca. Cereza negra, piel de naranja y cedro; acidez vibrante y taninos pulidos.',
    maridaje: 'Cordero, pasta al ragù, carnes rojas, quesos curados.', pieIzq: 'Hoy de 10:00 a 20:00', pieDer: 'El último regalo' })],
}, OUT);
