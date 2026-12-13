// Dos piezas del empujón de regalo de diciembre 2026 — domingo 13 y lunes 14.
// Estilo: GUIA-ESTILO.md, plantilla lib/estilo.mjs.
//
//   Dom 13 · post · Servicio: apartar en línea el domingo (navy — «avisos, horarios y servicios»)
//   Lun 14 · post · Ayala Champagne Brut Majeur (terracota — vidrio verde oscuro → fondo claro)
//
// Alternancia de fondos: el post anterior del feed (sáb 12, «Honorable») salió en crema,
// así que el domingo va navy y el lunes terracota. Ningún color se repite en posts seguidos.
//
// Existencias en almacén v612 (Supabase v612, products + inventory_levels, consultado el 13 dic 2026):
//   Ayala Brut Majeur (41AYCH) · 6 botellas · $1,710 La Paz
//   Espumosos con existencia en tienda: 15 referencias, 47 botellas en total.
//
// Datos de Ayala: ficha oficial de la casa, https://www.champagne-ayala.fr/champagne/brut-majeur/
//   Ensamble 55% Chardonnay · 30% Pinot Noir · 15% Meunier, 40% vinos de reserva.
//   Dosificación 6 g/L («faible dosage»). Tres años sobre lías. Fundada en Aÿ en 1860.
//   Cata oficial: «Or clair, bulle fine» / «Expressif, délicat agrumes, fleurs et fruits blancs»
//   / «Équilibrée et fraîche, précise, fruitée». Maridaje oficial: aperitivo, pescados blancos,
//   crustáceos (ostión, callo, langostino), aves y carnes blancas delicadas, quesos añejos.
// No se inventan notas de cata ni puntuaciones. Sin teléfono en las piezas (pedido de Sabrina, 30 nov 2026).
//
// Foto: packshot oficial de la casa, de su propia tienda en línea
// (boutique.champagne-ayala.fr, imagen 251 del producto «Ayala Brut Majeur»), con fondo
// transparente de origen. Esa imagen trae botella + estuche; se recorta SOLO la botella,
// porque el estuche es una presentación aparte y V612 no la tiene confirmada.
// Uso: node regalo-diciembre/build.mjs → regalo-diciembre/disenos/*.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, TIENDA, lock, rule, page, pageTema, lockTema, ruleTema, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'disenos');
const foto = (f) => `data:image/png;base64,${readFileSync(path.join(DIR, 'fotos', f)).toString('base64')}`;

// ── Domingo 13 · Servicio: el regalo se deja listo hoy ─────────────────────────
// Navy, la voz de la casa. El titular habla del regalo, no del cierre: el horario va en la tabla.
const domingo = page(P, 'mid', `
    ${lock}
    <div style="height:62px"></div>
    <div class="eyebrow">Boutique · Domingo</div>
    <div class="h" style="font-size:104px;margin-top:34px">El regalo, listo<i>para mañana.</i></div>
    <div style="height:44px"></div>${rule}<div style="height:38px"></div>
    <div class="p" style="font-size:39px">Aparta tus botellas en v612.mx.<br>Mañana las recoges envueltas,<br>con tarjeta escrita a mano.</div>
    <div style="height:48px"></div>
    <div class="tbl" style="text-align:left">
      <div class="tr"><span class="t">Hoy, domingo 13</span><span class="v" style="color:#C9A24C;font-style:italic">Cerrado</span></div>
      <div class="tr"><span class="t">Mañana, lunes 14</span><span class="v" style="color:#C9A24C;font-style:italic">10:00 — 20:00</span></div>
      <div class="tr"><span class="t">Apartados</span><span class="v" style="color:#C9A24C;font-style:italic">v612.mx</span></div>
    </div>
    <div class="grow"></div>
    <div style="height:44px"></div>
    <div class="foot" style="justify-content:center"><span>${TIENDA.direccion}</span></div>`);

// ── Lunes 14 · Ayala Champagne Brut Majeur (terracota) ─────────────────────────
const filas = (xs) => `<div class="tbl">${xs.map(([k, v]) =>
  `<div class="tr" style="padding:18px 0"><span class="k" style="font-size:17px">${k}</span><span class="v" style="font-size:28px">${v}</span></div>`).join('')}</div>`;

const ayala = pageTema(P, 'terracota', '', `
    ${lockTema('terracota')}
    <div style="height:34px"></div>
    <div class="eyebrow">La botella para brindar</div>
    <div style="display:flex;gap:46px;align-items:center;flex:1;margin-top:6px">
      <img src="${foto('41AYCH-ayala-brut-majeur-oficial.png')}" style="height:790px;margin-left:30px;filter:drop-shadow(0 20px 24px rgba(0,0,0,.3))">
      <div style="flex:1">
        <div class="h" style="font-size:68px">Ayala<i>Brut Majeur.</i></div>
        <div class="q" style="margin-top:14px;font-size:28px">Champagne · Aÿ, desde 1860</div>
        <div style="height:24px"></div>${ruleTema('terracota')}<div style="height:22px"></div>
        <div class="p" style="font-size:30px">Oro claro y burbuja fina. Cítricos, flores y fruta blanca; boca fresca y precisa.</div>
        <div style="height:26px"></div>
        ${filas([['Ensamble', '55% Chardonnay<br>30% Pinot Noir<br>15% Meunier'], ['Crianza', '3 años sobre lías'], ['Dosificación', '6 g/L · bajo azúcar'], ['Mesa', 'Ostión y callo de la bahía']])}
      </div>
    </div>
    <div class="foot"><span>Lo envolvemos para regalo</span><b>Centro, La Paz</b></div>`);

await render({
  'post-domingo-apartado-2026-12-13': [P, domingo],
  'post-ayala-brut-majeur-2026-12-14': [P, ayala],
}, OUT);
