// Vinos destacados de la semana del 30 nov al 5 dic 2026 — primer uso de la paleta extendida (GUIA-ESTILO.md).
// Selección: lo que ya rota en caja (Supabase v612, pos_sales, 30 días) con existencia en almacén v612.
//   Lun 30 · story  · Ensenadette Sangiovese (565ENSETIN) · terracota (botella oscura → fondo claro)
//   Mié 2  · post   · Bruma Ocho Reserva Mezcla (BRURESEMEZ) · terracota (botella negra → fondo claro)
//   Vie 4  · story  · L'Excessive Blanc 0.0% (LEXCEBLANC) · crema (vidrio ámbar → fondo claro)
// Fotos (destacados/fotos):
//   Bruma: packshot oficial de la tienda de Bruma (Ocho_Reserva_Frente.png), fondo transparente, recortado.
//   L'Excessive: packshot oficial de estoublon.com (EXCESSIVE_BLANC.png), fondo transparente, recortado.
//   Ensenadette: Discográfica no tiene sitio ni packshot; foto del catálogo V612 (storage product-images/565ENSETIN.jpg)
//   con el fondo recortado (rembg, isnet-general-use) → 565ENSETIN-ensenadette.png. El original queda como *-catalogo.jpg.
// Textos: Bruma y L'Excessive según las fichas oficiales; Ensenadette sin notas de cata (no hay ficha del productor).
// Uso: node destacados/build.mjs → destacados/disenos/*.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, S, TIENDA, pageTema, lockTema, ruleTema, pageCrema, lockCrema, rule, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'disenos');
const foto = (f, tipo = 'png') => `data:image/${tipo};base64,${readFileSync(path.join(DIR, 'fotos', f)).toString('base64')}`;
const sombra = 'filter:drop-shadow(0 20px 24px rgba(0,0,0,.3))';
const filas = (xs, fs = 30) => `<div class="tbl">${xs.map(([k, v]) =>
  `<div class="tr" style="padding:18px 0"><span class="k" style="font-size:17px">${k}</span><span class="v" style="font-size:${fs}px">${v}</span></div>`).join('')}</div>`;

// Lun 30 · Story · Ensenadette (terracota: botella oscura → fondo claro). Hueco libre para el sticker de link a WhatsApp («Apártalo»).
// Es el vino del día del lunes: se cata en la boutique con Coravin (confirmado por Sabrina el 29 nov).
// La foto recortada mide 165×650 px: se usa a 720 px de alto (×1.1) para no perder nitidez.
// Sin número de teléfono en las piezas (pedido de Sabrina, 30 nov 2026).
const ense = pageTema(S, 'terracota', 'mid', `
    <div style="height:90px"></div>${lockTema('terracota')}
    <div style="height:44px"></div>
    <div class="eyebrow">Para el intercambio</div>
    <div style="display:flex;gap:56px;align-items:center;margin-top:44px;text-align:left">
      <img src="${foto('565ENSETIN-ensenadette.png')}" style="height:720px;margin-left:30px;${sombra}">
      <div style="width:430px">
        <div class="h" style="font-size:80px">Ensenadette<i>Sangiovese.</i></div>
        <div class="q" style="margin-top:16px;font-size:29px">Discográfica · Valle de Guadalupe</div>
        <div style="height:30px"></div>${ruleTema('terracota')}<div style="height:30px"></div>
        <div class="p" style="font-size:34px">Un tinto mexicano para llevar a la posada.</div>
        <div class="h" style="font-size:46px;margin-top:30px;line-height:1.12"><em>Hoy lo catamos<br>en la boutique.</em></div>
      </div>
    </div>
    <div class="grow"></div>
    <div class="foot" style="flex-direction:column;align-items:center;gap:6px"><b>${TIENDA.horario}</b><span>${TIENDA.direccion}</span></div>
    <div style="height:230px"></div>`);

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

// Vie 4 · Story · L'Excessive Blanc 0.0% (crema). Hueco libre para el sticker de ubicación o link.
// Vidrio ámbar: cuenta como botella oscura (sobre burdeos la base se perdía) → fondo claro, como dice la guía.
// Variante «api»: se publica por la API, que no admite stickers; el link va escrito (v612.mx, sin teléfono).
const sitio = `<div style="text-align:center"><div class="eyebrow" style="font-size:19px">Apártalo en</div>
      <div class="h" style="font-size:58px;margin-top:8px">${TIENDA.sitio}</div></div>`;
const lexc = (api = false) => pageCrema(S, 'mid', `
    <div style="height:90px"></div>${lockCrema}
    <div style="height:44px"></div>
    <div class="eyebrow">Para quien maneja</div>
    <div style="display:flex;gap:44px;align-items:center;margin-top:40px;text-align:left">
      <img src="${foto('LEXCEBLANC-lexcessive-blanc.png')}" style="height:820px;filter:drop-shadow(0 20px 24px rgba(26,41,84,.22))">
      <div style="width:420px">
        <div class="h" style="font-size:80px">L’Excessive<i>0.0% alcohol.</i></div>
        <div class="q" style="margin-top:16px;font-size:29px">Château d’Estoublon · Provence</div>
        <div style="height:30px"></div>${rule}<div style="height:30px"></div>
        <div class="p" style="font-size:34px">Burbuja fina con notas de miel, lichi y agua de rosas.</div>
        <div class="p" style="font-size:34px;margin-top:22px">Para brindar en la posada y manejar de regreso.</div>
      </div>
    </div>
    <div class="grow"></div>${api ? `${sitio}<div style="height:70px"></div>` : ''}
    <div class="foot" style="flex-direction:column;align-items:center;gap:6px"><b>${TIENDA.horario}</b><span>${TIENDA.direccion}</span></div>
    <div style="height:230px"></div>`);

// Lun 30 · Post · El vino del día: Ensenadette (crema, mismo formato que los vinos del día del 23 al 25 nov en
// promos/build.mjs de la rama claude/upbeat-fermi-txlzpx). Solo cata, sin 20%. Sin notas de cata: no hay ficha del productor.
const vdd = pageCrema(P, '', `
    ${lockCrema}
    <div style="height:36px"></div>
    <div class="eyebrow" style="white-space:nowrap">El vino del día · Lunes 30 de noviembre</div>
    <div style="display:flex;gap:44px;align-items:center;flex:1;margin-top:6px">
      <img src="${foto('565ENSETIN-ensenadette.png')}" style="height:740px;margin-left:30px;filter:drop-shadow(0 18px 22px rgba(26,41,84,.22))">
      <div style="flex:1">
        <div class="h" style="font-size:72px;white-space:nowrap">Ensenadette<i>Sangiovese.</i></div>
        <div class="q" style="margin-top:14px;font-size:29px">Valle de Guadalupe · Baja California</div>
        <div style="height:26px"></div>${rule}<div style="height:24px"></div>
        <div class="p" style="font-size:31px">De Vinícola Discográfica, el proyecto del enólogo Alberto Rubio. Un tinto mexicano para la posada.</div>
        <div style="height:34px"></div>
        <div class="tbl"><div class="tr" style="padding:20px 0"><span class="k">Solo hoy</span><span class="v" style="font-size:42px;font-style:italic;color:#A8843A;white-space:nowrap">Cata en la boutique</span></div></div>
      </div>
    </div>
    <div class="foot"><span>Hoy de 10:00 a 20:00</span><b>Centro, La Paz</b></div>`);

await render({
  'vino-del-dia-ensenadette-2026-11-30': [P, vdd],
  'story-ensenadette': [S, ense],
  'post-bruma-ocho': [P, bruma],
  'story-lexcessive': [S, lexc()],
  'story-lexcessive-api': [S, lexc(true)],
}, OUT);
