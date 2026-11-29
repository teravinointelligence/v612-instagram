// Vinos destacados de la semana del 30 nov al 5 dic 2026 — primer uso de la paleta extendida (GUIA-ESTILO.md).
// Selección: lo que ya rota en caja (Supabase v612, pos_sales, 30 días) con existencia en almacén v612.
//   Lun 30 · story  · Ensenadette Sangiovese (565ENSETIN) · olivo
//   Mié 2  · post   · Bruma Ocho Reserva Mezcla (BRURESEMEZ) · terracota (botella negra → fondo claro)
//   Vie 4  · story  · L'Excessive Blanc 0.0% (LEXCEBLANC) · burdeos (botella dorada → fondo oscuro)
// Fotos (destacados/fotos):
//   Bruma: packshot oficial de la tienda de Bruma (Ocho_Reserva_Frente.png), fondo transparente, recortado.
//   L'Excessive: packshot oficial de estoublon.com (EXCESSIVE_BLANC.png), fondo transparente, recortado.
//   Ensenadette: Discográfica no tiene sitio ni packshot; foto del catálogo V612 (storage product-images/565ENSETIN.jpg)
//   en tarjeta, porque trae el fondo del cajón de madera. Cambiarla por la versión recortada cuando exista.
// Textos: Bruma y L'Excessive según las fichas oficiales; Ensenadette sin notas de cata (no hay ficha del productor).
// Uso: node destacados/build.mjs → destacados/disenos/*.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, S, TIENDA, pageTema, lockTema, ruleTema, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'disenos');
const foto = (f, tipo = 'png') => `data:image/${tipo};base64,${readFileSync(path.join(DIR, 'fotos', f)).toString('base64')}`;
const sombra = 'filter:drop-shadow(0 20px 24px rgba(0,0,0,.3))';
const filas = (xs, fs = 30) => `<div class="tbl">${xs.map(([k, v]) =>
  `<div class="tr" style="padding:18px 0"><span class="k" style="font-size:17px">${k}</span><span class="v" style="font-size:${fs}px">${v}</span></div>`).join('')}</div>`;

// Lun 30 · Story · Ensenadette (olivo). Hueco libre para el sticker de link a WhatsApp («Apártalo»).
const ense = pageTema(S, 'olivo', 'mid', `
    <div style="height:60px"></div>${lockTema('olivo')}
    <div style="height:34px"></div>
    <div class="eyebrow">Para el intercambio</div>
    <div class="h" style="font-size:96px;margin-top:20px">Ensenadette<i>Sangiovese.</i></div>
    <div class="q" style="margin-top:12px;font-size:32px">Discográfica · Valle de Guadalupe</div>
    <div style="height:34px"></div>
    <div style="padding:14px;background:#F4ECD8;box-shadow:0 24px 44px rgba(0,0,0,.32);transform:rotate(-1.5deg)">
      <img src="${foto('565ENSETIN-ensenadette-catalogo.jpg', 'jpeg')}" style="width:400px;display:block">
    </div>
    <div style="height:38px"></div>
    <div class="p" style="font-size:36px">Un tinto mexicano para<br>llevar a la posada.</div>
    <div class="grow"></div>
    <div style="height:150px"></div>
    <div class="foot" style="flex-direction:column;align-items:center;gap:6px"><b>${TIENDA.horario}</b><span>${TIENDA.direccion}</span></div>
    <div style="height:110px"></div>`);

// Mié 2 · Post · Bruma Ocho Reserva Mezcla (terracota).
const bruma = pageTema(P, 'terracota', '', `
    ${lockTema('terracota')}
    <div style="height:34px"></div>
    <div class="eyebrow">Vino mexicano · Para regalar</div>
    <div style="display:flex;gap:46px;align-items:center;flex:1;margin-top:6px">
      <img src="${foto('BRURESEMEZ-bruma-ocho-reserva-mezcla.png')}" style="height:800px;margin-left:24px;${sombra}">
      <div style="flex:1">
        <div class="h" style="font-size:70px">Bruma Ocho<i>Reserva Mezcla.</i></div>
        <div class="q" style="margin-top:14px;font-size:28px">Valle de Guadalupe · Lulú Martínez</div>
        <div style="height:24px"></div>${ruleTema('terracota')}<div style="height:22px"></div>
        <div class="p" style="font-size:30px">Mora azul, pimienta negra y violeta. Para borrego, mixiote o un estofado de diciembre.</div>
        <div style="height:28px"></div>
        ${filas([['Uvas', 'Cabernet · Petite Sirah'], ['Barrica', '16 meses'], ['Servicio', '15 – 17 °C']], 28)}
      </div>
    </div>
    <div class="foot"><span>Lo envolvemos para regalo</span><b>Centro, La Paz</b></div>`);

// Vie 4 · Story · L'Excessive Blanc 0.0% (burdeos). Hueco libre para el sticker de ubicación o link.
const lexc = pageTema(S, 'burdeos', 'mid', `
    <div style="height:90px"></div>${lockTema('burdeos')}
    <div style="height:44px"></div>
    <div class="eyebrow">Para quien maneja</div>
    <div style="display:flex;gap:44px;align-items:center;margin-top:40px;text-align:left">
      <img src="${foto('LEXCEBLANC-lexcessive-blanc.png')}" style="height:820px;${sombra}">
      <div style="width:420px">
        <div class="h" style="font-size:80px">L’Excessive<i>0.0% alcohol.</i></div>
        <div class="q" style="margin-top:16px;font-size:29px">Château d’Estoublon · Provence</div>
        <div style="height:30px"></div>${ruleTema('burdeos')}<div style="height:30px"></div>
        <div class="p" style="font-size:34px">Burbuja fina con notas de miel, lichi y agua de rosas.</div>
        <div class="p" style="font-size:34px;margin-top:22px">Para brindar en la posada y manejar de regreso.</div>
      </div>
    </div>
    <div class="grow"></div>
    <div class="foot" style="flex-direction:column;align-items:center;gap:6px"><b>${TIENDA.horario}</b><span>${TIENDA.direccion}</span></div>
    <div style="height:230px"></div>`);

await render({
  'story-ensenadette': [S, ense],
  'post-bruma-ocho': [P, bruma],
  'story-lexcessive': [S, lexc],
}, OUT);
