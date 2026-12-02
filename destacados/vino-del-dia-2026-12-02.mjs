// El vino del día · miércoles 2 de diciembre de 2026 · Nada Giuseppe Langhe Nebbiolo (003NANEBBI). Story 9:16.
// Crema: vidrio oscuro (Albeisa) → fondo claro, como los vinos del día del 30 nov y 1 dic. Solo cata en la boutique, sin descuento.
// Foto: packshot oficial de nadagiuseppe.it (wp-content/uploads/2016/05/LangheNebbiolo.jpg, 900×1000, fondo blanco),
// recortado a la botella sin retocar. OJO: la etiqueta del packshot dice 2019; la botella en tienda es 2022.
// Ficha: nadagiuseppe.it/prodotto/langhe-nebbiolo — Nebbiolo 100%, Treiso; 9.000 botellas; acero inoxidable, maceración
// 20–30 días; 8–9 meses en tonneaux de Allier de 500 l muy usados; primi piatti, carnes a la brasa, quesos; 17–18 °C.
// El productor no publica notas de cata: el texto no las inventa.
// Se publica por la API (sin stickers): «Apártalo en v612.mx» va escrito. Sin teléfono.
// Uso: node destacados/vino-del-dia-2026-12-02.mjs → destacados/disenos/story-vino-del-dia-nada-2026-12-02.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { S, TIENDA, pageCrema, lockCrema, rule, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const foto = `data:image/jpeg;base64,${readFileSync(path.join(DIR, 'fotos', '003NANEBBI-nada-langhe-nebbiolo.jpg')).toString('base64')}`;

const story = pageCrema(S, 'mid', `
    <div style="height:90px"></div>${lockCrema}
    <div style="height:44px"></div>
    <div class="eyebrow">El vino del día · Miércoles 2</div>
    <div style="display:flex;gap:40px;align-items:center;margin-top:40px;text-align:left">
      <img class="botella" src="${foto}" style="height:825px;margin-left:10px">
      <div style="width:440px">
        <div class="h" style="font-size:82px">Langhe<i>Nebbiolo.</i></div>
        <div class="q" style="margin-top:16px;font-size:29px">Nada Giuseppe · Piamonte</div>
        <div style="height:30px"></div>${rule}<div style="height:30px"></div>
        <div class="p" style="font-size:33px">De Treiso, el pueblo del Barbaresco. La familia Nada cuida sus viñas desde 1960.</div>
        <div class="p" style="font-size:33px;margin-top:20px">Para pasta, asados y quesos.</div>
        <div class="h" style="font-size:46px;margin-top:30px;line-height:1.12"><em>Hoy lo catamos<br>en la boutique.</em></div>
      </div>
    </div>
    <div class="grow"></div>
    <div style="text-align:center"><div class="eyebrow" style="font-size:19px">Apártalo en</div>
      <div class="h" style="font-size:58px;margin-top:8px">${TIENDA.sitio}</div></div>
    <div style="height:70px"></div>
    <div class="foot" style="flex-direction:column;align-items:center;gap:6px"><b>Hoy de 10:00 a 20:00</b><span>${TIENDA.direccion}</span></div>
    <div style="height:230px"></div>`);

await render({ 'story-vino-del-dia-nada-2026-12-02': [S, story] }, path.join(DIR, 'disenos'));
