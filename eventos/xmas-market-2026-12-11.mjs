// Xmas Market en Puerta Cortés · viernes 11 de diciembre de 2026 · versión «hoy».
// Repite la pieza publicada el 2 dic (https://www.instagram.com/p/DgdZN9Djbap/, fondo burdeos) con el texto en presente:
// se publica el mismo día del bazar, antes de las 17:00. Feed 4:5 y story 9:16 (la story se sube desde la app, con link a v612.mx).
// Feed: 10 dic Pancrudo (navy) → 11 dic este post (burdeos) → 12 dic Honorable (navy): no repite fondo.
// Uso: node eventos/xmas-market-2026-12-11.mjs → eventos/disenos/post-xmas-market-hoy-2026-12-11.jpg y story-xmas-market-hoy-2026-12-11.jpg
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { P, S, pageTema, lockTema, ruleTema, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const T = 'burdeos';
const fila = (k, v) => `<div class="tr" style="padding:22px 0"><span class="k">${k}</span><span class="v">${v}</span></div>`;

const feed = pageTema(P, T, 'mid', `
    ${lockTema(T)}
    <div style="height:48px"></div>
    <div class="eyebrow">Hoy · Nos vemos en el bazar</div>
    <div class="h" style="font-size:104px;margin-top:30px">Xmas Market<i>en Puerta Cortés.</i></div>
    <div style="height:46px"></div>${ruleTema(T)}<div style="height:40px"></div>
    <div class="p" style="font-size:40px;max-width:820px">Esta tarde V612 sale de la boutique por unas horas: llevamos vinos para regalar.</div>
    <div style="height:44px"></div>
    <div class="tbl" style="text-align:left">
      ${fila('Hoy', 'Viernes 11 de diciembre')}
      ${fila('Hora', '5:00 a 9:00 pm')}
      ${fila('Dónde', 'Pueblito Marinero · Puerta Cortés')}
    </div>
    <div class="grow"></div>
    <div class="foot"><span>La Paz, B.C.S.</span><b>v612.mx</b></div>`);

const story = pageTema(S, T, 'mid', `
    <div style="height:150px"></div>${lockTema(T)}
    <div class="grow"></div>
    <div class="eyebrow">Hoy · Nos vemos en el bazar</div>
    <div class="h" style="font-size:124px;margin-top:40px">Xmas Market<i>en Puerta Cortés.</i></div>
    <div style="height:54px"></div>${ruleTema(T)}<div style="height:46px"></div>
    <div class="p" style="font-size:44px;max-width:820px">Esta tarde V612 sale de la boutique: llevamos vinos para regalar.</div>
    <div style="height:48px"></div>
    <div class="tbl" style="text-align:left">
      ${fila('Hora', '5:00 a 9:00 pm')}
      ${fila('Dónde', 'Pueblito Marinero · Puerta Cortés')}
    </div>
    <div class="grow"></div>
    <div class="foot" style="justify-content:center"><b>v612.mx</b></div><div style="height:150px"></div>`);

await render({
  'post-xmas-market-hoy-2026-12-11': [P, feed],
  'story-xmas-market-hoy-2026-12-11': [S, story],
}, path.join(DIR, 'disenos'));
