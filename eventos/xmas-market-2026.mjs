// Xmas Market de Puerta Cortés · viernes 11 de diciembre de 2026, 17:00 a 21:00 · Pueblito Marinero, La Paz.
// V612 participa con un puesto. Datos tomados del cartel del organizador (enviado por Sabrina el 1 dic 2026).
// No se usa el arte del cartel: pieza propia en burdeos (paleta extendida, sin botella).
// Uso: node eventos/xmas-market-2026.mjs → eventos/disenos/*.jpg
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { P, S, pageTema, lockTema, ruleTema, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const T = 'burdeos';
const filas = (fs) => `<div class="tbl" style="width:100%">${[['Cuándo', 'Viernes 11 de diciembre'], ['Hora', '5:00 a 9:00 pm'], ['Dónde', 'Pueblito Marinero · Puerta Cortés']]
  .map(([k, v]) => `<div class="tr" style="padding:22px 0"><span class="k">${k}</span><span class="v" style="font-size:${fs}px;white-space:nowrap">${v}</span></div>`).join('')}</div>`;

const post = pageTema(P, T, 'mid', `
    ${lockTema(T)}
    <div style="height:56px"></div>
    <div class="eyebrow">Nos vemos en el bazar</div>
    <div style="height:30px"></div>
    <div class="h" style="font-size:104px">Xmas Market<i>en Puerta Cortés.</i></div>
    <div style="height:36px"></div>${ruleTema(T)}<div style="height:32px"></div>
    <div class="p" style="font-size:36px;max-width:780px">V612 sale de la boutique por una tarde: llevamos vinos para regalar.</div>
    <div style="height:44px"></div>
    ${filas(34)}
    <div class="grow"></div>
    <div class="foot"><span>La Paz, B.C.S.</span><b>v612.mx</b></div>`);

const story = pageTema(S, T, 'mid', `
    <div style="height:110px"></div>${lockTema(T)}
    <div style="height:90px"></div>
    <div class="eyebrow">Nos vemos en el bazar</div>
    <div style="height:40px"></div>
    <div class="h" style="font-size:118px">Xmas Market<i>en Puerta Cortés.</i></div>
    <div style="height:50px"></div>${ruleTema(T)}<div style="height:46px"></div>
    <div class="p" style="font-size:42px;max-width:820px">V612 sale de la boutique por una tarde: llevamos vinos para regalar.</div>
    <div style="height:64px"></div>
    ${filas(36)}
    <div class="grow"></div>
    <div class="foot" style="justify-content:center"><b>v612.mx</b></div>
    <div style="height:230px"></div>`);

await render({ 'post-xmas-market': [P, post], 'story-xmas-market': [S, story] }, path.join(DIR, 'disenos'));
