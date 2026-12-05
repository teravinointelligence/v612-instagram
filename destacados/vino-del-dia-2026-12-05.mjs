// El vino del día · sábado 5 de diciembre de 2026 · Maca y Olivia Tempranillo 375 ml (MACATEMMIN).
// Mismo formato que los del 30 nov, 1 y 4 dic (crema, solo cata en la boutique, sin descuento).
// Foto: packshot de brewwines.mx (VINO_MACA_Y_OLIVIA_CABERNET_TEMPRANILLO_MALBEC.jpg, 1080×1350 sobre blanco),
// fondo recortado con rembg (isnet-general-use); original en fotos/MACATEMMIN-maca-y-olivia-original.jpg.
// El packshot es la botella de 750 ml; en tienda está la de 375 ml (misma etiqueta). Regla de Sabrina (24 nov):
// se prefiere un packshot limpio aunque no coincida en todo con la botella de tienda.
// Ficha: brewwines.mx/products/maca-y-olivia-cabernet-sauvignon-tempranillo-y-malbec — Cabernet Sauvignon,
// Tempranillo y Malbec; moras, cereza, frambuesa, fresa, coco, mentol, eucalipto; acidez equilibrada, tanino
// dulce, cuerpo medio, retrogusto a frutos rojos y mentol. Maridaje: recomendación de la casa.
// Uso: node destacados/vino-del-dia-2026-12-05.mjs → destacados/disenos/vino-del-dia-maca-y-olivia-2026-12-05.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, pageCrema, lockCrema, rule, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const foto = `data:image/png;base64,${readFileSync(path.join(DIR, 'fotos', 'MACATEMMIN-maca-y-olivia.png')).toString('base64')}`;

const vdd = pageCrema(P, '', `
    ${lockCrema}
    <div style="height:36px"></div>
    <div class="eyebrow" style="white-space:nowrap">El vino del día · Sábado 5 de diciembre</div>
    <div style="display:flex;gap:44px;align-items:center;flex:1;margin-top:6px">
      <img src="${foto}" style="height:800px;margin-left:34px;filter:drop-shadow(0 18px 22px rgba(26,41,84,.22))">
      <div style="flex:1">
        <div class="h" style="font-size:74px;white-space:nowrap">Maca y Olivia<i>Tempranillo.</i></div>
        <div class="q" style="margin-top:14px;font-size:29px">Dolores Hidalgo · Guanajuato</div>
        <div style="height:26px"></div>${rule}<div style="height:24px"></div>
        <div class="p" style="font-size:31px">Cabernet Sauvignon, Tempranillo y Malbec. Moras, cereza y un toque de eucalipto; taninos dulces y cuerpo medio.</div>
        <div style="height:34px"></div>
        <div class="tbl"><div class="tr" style="padding:20px 0"><span class="k">Solo hoy</span><span class="v" style="font-size:42px;font-style:italic;color:#A8843A;white-space:nowrap">Cata en la boutique</span></div></div>
      </div>
    </div>
    <div class="foot"><span>Hoy de 10:00 a 20:00</span><b>Centro, La Paz</b></div>`);

await render({ 'vino-del-dia-maca-y-olivia-2026-12-05': [P, vdd] }, path.join(DIR, 'disenos'));
