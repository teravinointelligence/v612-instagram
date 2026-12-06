// Domingo 6 de diciembre de 2026 · post de feed · L'Excessive Blanc 0.0% (LEXCEBLANC).
// La boutique cierra el domingo: el llamado es apartar en v612.mx y recoger desde el lunes.
// Retoma la story del viernes 4 que no salió (la sesión se reinició antes de publicarla), ahora como post de feed.
// Fondo terracota (vidrio ámbar → fondo claro). Feed: 5 dic crema (vino del día) → 6 dic terracota → 8 dic Viña Dorana.
// Foto: packshot oficial de estoublon.com (fotos/LEXCEBLANC-lexcessive-blanc.png).
// Ficha: estoublon.com «L’excessive White» — espumoso 0.0% (se evita la fermentación alcohólica); miel, lichi y agua
// de rosas; jazmín, mimosa y acacia; servir entre 4 y 6 °C. No llamarlo «vino sin alcohol».
// Uso: node destacados/domingo-2026-12-06.mjs → destacados/disenos/post-lexcessive-2026-12-06.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, pageTema, lockTema, ruleTema, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const foto = `data:image/png;base64,${readFileSync(path.join(DIR, 'fotos', 'LEXCEBLANC-lexcessive-blanc.png')).toString('base64')}`;
const filas = (xs) => `<div class="tbl">${xs.map(([k, v]) =>
  `<div class="tr" style="padding:18px 0"><span class="k" style="font-size:17px">${k}</span><span class="v" style="font-size:28px">${v}</span></div>`).join('')}</div>`;

const post = pageTema(P, 'terracota', '', `
    ${lockTema('terracota')}
    <div style="height:34px"></div>
    <div class="eyebrow">Para quien maneja · Para brindar</div>
    <div style="display:flex;gap:46px;align-items:center;flex:1;margin-top:6px">
      <img src="${foto}" style="height:800px;margin-left:24px;filter:drop-shadow(0 20px 24px rgba(91,42,28,.25))">
      <div style="flex:1">
        <div class="h" style="font-size:72px">L’Excessive<i>0.0% alcohol.</i></div>
        <div class="q" style="margin-top:14px;font-size:28px">Château d’Estoublon · Provence</div>
        <div style="height:24px"></div>${ruleTema('terracota')}<div style="height:22px"></div>
        <div class="p" style="font-size:30px">Burbuja fina con notas de miel, lichi y agua de rosas. Para brindar en la posada y manejar de regreso.</div>
        <div style="height:28px"></div>
        ${filas([['Alcohol', '0.0%'], ['Servicio', '4 – 6 °C']])}
      </div>
    </div>
    <div class="foot"><span>Apártalo en v612.mx</span><b>Centro, La Paz</b></div>`);

await render({ 'post-lexcessive-2026-12-06': [P, post] }, path.join(DIR, 'disenos'));
