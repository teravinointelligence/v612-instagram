// Cortesías por tu compra · diciembre 2026 · post de feed (4:5) + story (9:16).
// Mecánica de la boutique, no de un solo día: por eso va en navy, que en GUIA-ESTILO.md es el fondo
// de avisos y servicios («la voz de la casa») y no compite con los posts de producto de la semana.
// Fotos: recortes de los tres productos del arte que mandó Sabrina el 8 dic 2026 (1080×1350, 296×327 cada uno).
// Son fotos reales de la mercancía, no generadas. Si aparecen los originales conviene rehacerlas:
// estos recortes vienen de un JPG ya comprimido y se usan a escala 1:1 o menor para que no se note.
// Uso: node promos/cortesias-diciembre-2026.mjs → promos/disenos/cortesias-diciembre-2026-{post,story}.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, S, page, lock, rule, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const b64 = (f) => `data:image/png;base64,${readFileSync(path.join(DIR, 'fotos', f)).toString('base64')}`;

const PIEZAS = [
  { foto: b64('cortesia-bolsa.png'), pie: 'Bolsa 6 botellas' },
  { foto: b64('cortesia-descorchador.png'), pie: 'Descorchador' },
  { foto: b64('cortesia-copa.png'), pie: 'Copa grabada' },
];

const NIVELES = [
  ['Más de $2,000', 'Bolsa para 6 botellas'],
  ['Más de $3,500', 'Bolsa + descorchador'],
  ['Más de $5,000', 'Bolsa + descorchador + 2 copas'],
];

const estilos = (ancho) => `
  .fotos{display:flex;gap:26px;justify-content:center;width:100%}
  .pieza{flex:1;display:flex;flex-direction:column;align-items:center}
  .pieza img{width:${ancho}px;height:${Math.round(ancho * 327 / 296)}px;object-fit:cover;display:block;
    border:1.5px solid rgba(201,162,76,.55)}
  .pieza span{font-family:'Jost',sans-serif;font-weight:500;font-size:17px;letter-spacing:.22em;
    text-transform:uppercase;color:rgba(244,236,216,.72);margin-top:16px;text-align:center;line-height:1.5}
  .nivel .n{font-style:italic;font-size:44px;color:#C9A24C;min-width:286px;white-space:nowrap;text-align:left}
  .nivel .t{font-size:34px;line-height:1.25;text-align:right;flex:1;color:rgba(244,236,216,.94)}
  .legal{font-family:'Jost',sans-serif;font-weight:400;font-size:18px;letter-spacing:.14em;
    text-transform:uppercase;color:rgba(244,236,216,.55);text-align:center;line-height:1.7}
`;

const fotos = (ancho) => `
    <div class="fotos">${PIEZAS.map((p) => `
      <div class="pieza"><img src="${p.foto}"><span>${p.pie}</span></div>`).join('')}
    </div>`;

const niveles = (pad) => `
    <div class="tbl">${NIVELES.map(([monto, regalo]) => `
      <div class="tr nivel" style="padding:${pad}px 0"><span class="n">${monto}</span><span class="t">${regalo}</span></div>`).join('')}
    </div>`;

const post = page(P, 'mid', `
    <style>${estilos(210)}</style>
    ${lock}
    <div style="height:58px"></div>
    <div class="eyebrow">Diciembre en la boutique</div>
    <div style="height:20px"></div>
    <div class="h" style="font-size:78px">Cortesías por<i>tu compra.</i></div>
    <div style="height:40px"></div>
    ${fotos(210)}
    <div style="height:34px"></div>
    ${niveles(19)}
    <div style="height:30px"></div>
    <div class="legal">Aplica el nivel más alto de tu compra · No acumulable<br>Del 9 al 31 de diciembre · Hasta agotar existencias</div>
    <div class="grow" style="min-height:40px"></div>
    <div class="foot"><span>Lunes a sábado · 10:00 — 20:00</span><b>Centro, La Paz</b></div>`);

const story = page(S, 'mid', `
    <style>${estilos(248)}</style>
    <div style="height:120px"></div>
    ${lock}
    <div style="height:86px"></div>
    <div class="eyebrow">Diciembre en la boutique</div>
    <div style="height:22px"></div>
    <div class="h" style="font-size:96px">Cortesías por<i>tu compra.</i></div>
    <div style="height:44px"></div>
    ${rule}
    <div style="height:44px"></div>
    ${fotos(248)}
    <div style="height:52px"></div>
    ${niveles(22)}
    <div style="height:32px"></div>
    <div class="legal">Aplica el nivel más alto de tu compra · No acumulable<br>Del 9 al 31 de diciembre · Hasta agotar existencias</div>
    <div class="grow" style="min-height:56px"></div>
    <div class="foot" style="justify-content:center;text-align:center"><span>Héroes de Independencia esq. Independencia<br>Centro, La Paz · 10:00 — 20:00 · v612.mx</span></div>
    <div style="height:90px"></div>`);

await render({
  'cortesias-diciembre-2026-post': [P, post],
  'cortesias-diciembre-2026-story': [S, story],
}, path.join(DIR, 'disenos'));
