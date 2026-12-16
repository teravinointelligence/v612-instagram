// TERAVINO · cierre de 2026 — las cinco piezas que faltaban del calendario de diciembre.
//
// Formato y plantilla tomados de las piezas que ya están programadas (dic 16, 18 y 21):
// 1080x1080, foto a sangre, marco carmesí, «TERAVINO» arriba a la izquierda, chapa arriba
// a la derecha, y el bloque de texto abajo a la izquierda sobre un velo blanco.
// Marca: marfil #F6EFE4, carmesí #A91E3A, dorado #C9A96E, tinta #241F1C. Playfair + Jost.
//
// Las fotos de esta serie se generan y se componen («source»: «higgsfield+compose» en
// ig_media_assets). Si falta el archivo en fotos/, la pieza se arma igual sobre un fondo
// neutro para poder revisar tipografía y copy antes de gastar créditos en la imagen.
//
// Uso: node teravino/diciembre-2026/build.mjs → teravino/diciembre-2026/disenos/*.jpg
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const DIR = path.dirname(new URL(import.meta.url).pathname);
const Q = [1080, 1080];
const C = { marfil: '#F6EFE4', carmesi: '#A91E3A', dorado: '#C9A96E', tinta: '#241F1C' };

// Foto a sangre. Sin archivo → fondo neutro, para revisar el texto antes de generarla.
const fondo = (archivo) => {
  const f = archivo && path.join(DIR, 'fotos', archivo);
  if (f && fs.existsSync(f)) {
    const ext = path.extname(f).slice(1).replace('jpg', 'jpeg');
    return `background-image:url('data:image/${ext};base64,${fs.readFileSync(f).toString('base64')}');background-size:cover;background-position:center`;
  }
  return `background:linear-gradient(160deg,#EFE7DA 0%,#E6DCCB 48%,#DED2BE 100%)`;
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1080px}
body{color:${C.tinta};font-family:'Playfair Display',Georgia,serif;font-variant-numeric:lining-nums;position:relative;overflow:hidden}
.foto{position:absolute;inset:0}
/* Velo blanco de abajo: sostiene el texto sin tapar la foto */
.velo-top{position:absolute;left:0;right:0;top:0;height:22%;background:linear-gradient(180deg,rgba(255,255,255,.80) 0%,rgba(255,255,255,.42) 48%,rgba(255,255,255,0) 100%)}
.velo{position:absolute;left:0;right:0;bottom:0;height:52%;background:linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.62) 38%,rgba(255,255,255,.93) 68%,rgba(255,255,255,.97) 100%)}
.marco{position:absolute;inset:40px;border:1px solid rgba(169,30,58,.55);pointer-events:none}
.wrap{position:absolute;inset:40px;padding:46px 36px 40px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:flex-start}
.marca{font-weight:500;font-size:27px;letter-spacing:.34em;color:${C.tinta}}
.chapa{font-family:'Jost',sans-serif;font-weight:500;font-size:18px;letter-spacing:.24em;text-transform:uppercase;
  color:${C.carmesi};background:rgba(255,255,255,.9);border:1px solid rgba(169,30,58,.5);border-radius:999px;padding:13px 30px;white-space:nowrap}
.grow{flex:1}
.eyebrow{font-family:'Jost',sans-serif;font-weight:500;font-size:19px;letter-spacing:.26em;text-transform:uppercase;color:${C.carmesi}}
.h{font-weight:500;line-height:1.02;letter-spacing:-.015em;margin-top:22px}
.h em{font-style:italic;font-weight:400;color:${C.carmesi}}
.sub{font-family:'Jost',sans-serif;font-weight:400;font-size:27px;line-height:1.45;color:rgba(36,31,28,.86);margin-top:20px}
.hdl{font-family:'Jost',sans-serif;font-weight:500;font-size:19px;letter-spacing:.24em;text-transform:uppercase;color:${C.carmesi};margin-top:26px}
/* Variante de lista, para la pieza de servicio del 30 */
.lista{margin-top:24px;width:100%}
.li{display:flex;align-items:baseline;gap:20px;padding:15px 0;border-top:1px solid rgba(169,30,58,.28)}
.li:last-child{border-bottom:1px solid rgba(169,30,58,.28)}
.li b{font-family:'Jost',sans-serif;font-weight:500;font-size:17px;letter-spacing:.2em;color:${C.carmesi};min-width:34px}
.li span{font-family:'Jost',sans-serif;font-weight:400;font-size:25px;line-height:1.35;color:rgba(36,31,28,.86)}
.li span i{font-family:'Playfair Display',serif;font-style:italic;color:${C.carmesi};font-weight:500}
`;

const pieza = ({ chapa, eyebrow, titular, sub, lista, hz = 86, foto }) => `<!doctype html><html><head><meta charset="utf-8">
<style>${css}</style></head><body>
<div class="foto" style="${fondo(foto)}"></div>
<div class="velo-top"></div>
<div class="velo"></div>
<div class="marco"></div>
<div class="wrap">
  <div class="top"><span class="marca">TERAVINO</span><span class="chapa">${chapa}</span></div>
  <div class="grow"></div>
  <div class="eyebrow">${eyebrow}</div>
  <div class="h" style="font-size:${hz}px">${titular}</div>
  ${lista ? `<div class="lista">${lista.map(([n, t]) => `<div class="li"><b>${n}</b><span>${t}</span></div>`).join('')}</div>` : ''}
  ${sub ? `<div class="sub">${sub}</div>` : ''}
  <div class="hdl">@teravinowine</div>
</div></body></html>`;

export const PIEZAS = {
  // 23 dic · serie El Momento, entrega 08
  'dic23-momento-08-nochebuena': {
    chapa: 'El Momento · 08',
    eyebrow: 'Diciembre · la noche que no se apura',
    titular: 'La <em>Nochebuena.</em>',
    sub: 'Cuando ya se sirvió todo, un tinto con años.',
    foto: 'dic23-nochebuena.png',
  },
  // 25 dic · felicitación; no vende nada
  'dic25-feliz-navidad': {
    chapa: '25 de diciembre',
    eyebrow: 'Los Cabos · La Paz · Todos Santos · Tijuana · Vallarta',
    titular: 'Feliz <em>Navidad.</em>',
    sub: 'Hoy no vendemos nada. Hoy brindamos.',
    foto: 'dic25-navidad.png',
  },
  // 28 dic · cierre de año
  'dic28-cierre-2026': {
    chapa: '2026',
    eyebrow: 'Cierre de año',
    titular: 'Lo que nos dejó <em>2026.</em>',
    sub: 'Nuevas bodegas, nuevas mesas, el mismo equipo pequeño.',
    foto: 'dic28-cierre.png',
  },
  // 30 dic · servicio; la única con lista
  'dic30-servir-la-burbuja': {
    chapa: 'Antes del 31',
    eyebrow: 'Servicio · la botella de medianoche',
    titular: 'Tres cosas <em>antes de abrir.</em>',
    hz: 76,
    lista: [
      ['01', 'Frío, no helado: <i>8 a 10 °C</i>, una hora en hielo con agua.'],
      ['02', 'Sin pop: gira <i>la botella</i>, no el corcho.'],
      ['03', 'Copa, no flauta: deja <i>respirar</i> la burbuja.'],
    ],
    foto: 'dic30-burbuja.png',
  },
  // 31 dic 18:30 · serie El Momento, entrega 09
  'dic31-momento-09-medianoche': {
    chapa: 'El Momento · 09',
    eyebrow: '31 de diciembre · medianoche',
    titular: 'La <em>medianoche.</em>',
    sub: 'Doce uvas y una burbuja que se recuerde.',
    foto: 'dic31-medianoche.png',
  },
};

const browser = await chromium.launch();
for (const [nombre, spec] of Object.entries(PIEZAS)) {
  const pg = await browser.newPage({ viewport: { width: Q[0], height: Q[1] }, deviceScaleFactor: 1 });
  await pg.setContent(pieza(spec), { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  const over = await pg.evaluate(() => { const e = document.querySelector('.wrap'); return e.scrollHeight - e.clientHeight; });
  if (over > 0) console.warn(`${nombre}: desborde ${over}px`);
  const hayFoto = fs.existsSync(path.join(DIR, 'fotos', spec.foto));
  await pg.screenshot({ path: path.join(DIR, 'disenos', `${nombre}.jpg`), type: 'jpeg', quality: 95 });
  await pg.close();
  console.log(hayFoto ? 'ok  ' : 'ok (sin foto, fondo neutro)  ', nombre);
}
await browser.close();
