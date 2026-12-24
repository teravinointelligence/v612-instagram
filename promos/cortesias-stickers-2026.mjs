// Cortesías por tu compra + stickers de regalo · post de feed (4:5) + story (9:16).
// Sigue a promos/cortesias-diciembre-2026.mjs (PR #39): mismo fondo navy (pieza de servicio, «la voz de la casa»),
// mismas cortesías de merch y la misma tabla; lo nuevo es el sticker que va en cada ticket.
// Mecánica aprobada por Sabrina el 24 dic 2026:
//   $500 a $699 → sticker Órbita · $700 en adelante → sticker Vino en mi Órbita (uno por ticket, se suma a lo demás)
//   Más de $2,000 bolsa · más de $3,500 + descorchador · más de $5,000 + 2 copas (solo el nivel más alto)
// Dos variantes, porque el Vino en mi Órbita (pedido Creatify #55689) llega hacia mediados de enero:
//   A «ahora»    → solo el Órbita, desde $500. Es lo que la tienda puede cumplir hoy.
//   B «completa» → los dos stickers con su tramo. Para cuando el dorado esté en tienda.
// Stickers: arte original de Creatify (PNG 1254×1254), sin el halo del recorte y reducido a 640 px
// → promos/fotos/sticker-{orbita,vino-en-mi-orbita}.png
// Vigencia (Sabrina, 24 dic 2026): hasta el 28 de febrero de 2027, solo en la boutique.
// Solo se publica la B, cuando el Vino en mi Órbita esté en tienda. La A queda como respaldo y no se publica.
// Uso: node promos/cortesias-stickers-2026.mjs
//   → promos/disenos/cortesias-stickers-2026-{a,b}-{post,story}.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, S, page, lock, rule, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const b64 = (f) => `data:image/png;base64,${readFileSync(path.join(DIR, 'fotos', f)).toString('base64')}`;
const VIGENCIA = process.env.VIGENCIA || 'Válido hasta el 28 de febrero';

const ORBITA = { foto: b64('sticker-orbita.png'), nombre: 'Sticker Órbita' };
const DORADO = { foto: b64('sticker-vino-en-mi-orbita.png'), nombre: 'Sticker Vino en mi Órbita' };

const NIVELES = [
  ['Más de $2,000', 'Bolsa para 6 botellas'],
  ['Más de $3,500', 'Bolsa + descorchador'],
  ['Más de $5,000', 'Bolsa + descorchador + 2 copas'],
];

const VARIANTES = {
  a: {
    stickers: [{ ...ORBITA, tramo: 'Desde $500' }],
    legal: ['Un sticker por ticket · Se suma a las cortesías',
      'Bolsa, descorchador y copas: aplica el nivel más alto',
      `${VIGENCIA} · Solo en la boutique`, 'Hasta agotar existencias'],
  },
  b: {
    stickers: [{ ...ORBITA, tramo: '$500 a $699' }, { ...DORADO, tramo: 'Desde $700' }],
    legal: ['Un sticker por ticket · Se suma a las cortesías',
      'Bolsa, descorchador y copas: aplica el nivel más alto',
      `${VIGENCIA} · Solo en la boutique`, 'Hasta agotar existencias'],
  },
};

const estilos = (alto) => `
  .wrap>*{flex-shrink:0}
  .stk{display:flex;gap:70px;justify-content:center;align-items:flex-end;width:100%}
  .stk figure{display:flex;flex-direction:column;align-items:center}
  .stk img{height:${alto}px;width:auto;display:block;filter:drop-shadow(0 10px 18px rgba(8,14,34,.55))}
  .stk .tramo{font-style:italic;font-size:40px;color:#C9A24C;margin-top:14px;line-height:1}
  .stk .nom{font-family:'Jost',sans-serif;font-weight:500;font-size:17px;letter-spacing:.22em;
    text-transform:uppercase;color:rgba(244,236,216,.72);margin-top:12px}
  .nivel .n{font-style:italic;font-size:40px;color:#C9A24C;min-width:260px;white-space:nowrap;text-align:left}
  .nivel .t{font-size:32px;line-height:1.25;text-align:right;flex:1;color:rgba(244,236,216,.94)}
  .sub{font-family:'Jost',sans-serif;font-weight:500;font-size:17px;letter-spacing:.3em;text-transform:uppercase;
    color:#C9A24C;margin-bottom:14px}
  .legal{font-family:'Jost',sans-serif;font-weight:400;font-size:17px;letter-spacing:.14em;
    text-transform:uppercase;color:rgba(244,236,216,.55);text-align:center;line-height:1.75}
`;

const stickers = (v) => `
    <div class="stk">${v.stickers.map((s) => `
      <figure><img src="${s.foto}"><span class="tramo">${s.tramo}</span><span class="nom">${s.nombre}</span></figure>`).join('')}
    </div>`;

const niveles = (pad) => `
    <div class="sub">Y además, según tu compra</div>
    <div class="tbl">${NIVELES.map(([monto, regalo]) => `
      <div class="tr nivel" style="padding:${pad}px 0"><span class="n">${monto}</span><span class="t">${regalo}</span></div>`).join('')}
    </div>`;

const legal = (v) => `<div class="legal">${v.legal.join('<br>')}</div>`;

const post = (v) => page(P, 'mid', `
    <style>${estilos(v.stickers.length > 1 ? 150 : 164)}</style>
    ${lock}
    <div style="height:30px"></div>
    <div class="eyebrow">Cortesías por tu compra</div>
    <div style="height:16px"></div>
    <div class="h" style="font-size:66px">Tu sticker<i>de regalo.</i></div>
    <div style="height:26px"></div>
    ${stickers(v)}
    <div style="height:28px"></div>
    ${niveles(9)}
    <div style="height:20px"></div>
    ${legal(v)}
    <div class="grow" style="min-height:24px"></div>
    <div class="foot"><span>Lunes a sábado · 10:00 — 20:00</span><b>Centro, La Paz</b></div>`);

const story = (v) => page(S, 'mid', `
    <style>${estilos(v.stickers.length > 1 ? 230 : 250)}</style>
    <div style="height:110px"></div>
    ${lock}
    <div style="height:70px"></div>
    <div class="eyebrow">Cortesías por tu compra</div>
    <div style="height:22px"></div>
    <div class="h" style="font-size:92px">Tu sticker<i>de regalo.</i></div>
    <div style="height:40px"></div>
    ${rule}
    <div style="height:46px"></div>
    ${stickers(v)}
    <div style="height:54px"></div>
    ${niveles(20)}
    <div style="height:30px"></div>
    ${legal(v)}
    <div class="grow" style="min-height:50px"></div>
    <div class="foot" style="justify-content:center;text-align:center"><span>Héroes de Independencia esq. Independencia<br>Centro, La Paz · 10:00 — 20:00 · v612.mx</span></div>
    <div style="height:90px"></div>`);

const designs = {};
for (const [k, v] of Object.entries(VARIANTES)) {
  designs[`cortesias-stickers-2026-${k}-post`] = [P, post(v)];
  designs[`cortesias-stickers-2026-${k}-story`] = [S, story(v)];
}
await render(designs, path.join(DIR, 'disenos'));
