// El vino del día · viernes 4 de diciembre de 2026 · Bouza do Rei Albariño (255BODAL).
// Mismo formato que los del 30 nov y 1 dic (crema, solo cata en la boutique, sin descuento).
// Foto: packshot oficial de bouzadorei.com (albarino-bouza-do-rei-r.jpg, 1500×1500 sobre blanco),
// fondo recortado y reflejo del piso eliminado; original en fotos/255BODAL-bouza-do-rei-original.jpg.
// Ficha: bouzadorei.com/albarino-bouza-do-rei — 100% Albariño, DO Rías Baixas, 12,5% vol, corcho natural;
// pajizo amarillento brillante; nariz fragante e intensa, floral y frutal; boca suave, amplia y sabrosa,
// retronasal persistente y fina. Temperatura de servicio y maridaje: recomendación de la casa.
// Uso: node destacados/vino-del-dia-2026-12-04.mjs → destacados/disenos/vino-del-dia-bouza-do-rei-2026-12-04.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, pageCrema, lockCrema, rule, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const foto = `data:image/png;base64,${readFileSync(path.join(DIR, 'fotos', '255BODAL-bouza-do-rei-albarino.png')).toString('base64')}`;

const vdd = pageCrema(P, '', `
    ${lockCrema}
    <div style="height:36px"></div>
    <div class="eyebrow" style="white-space:nowrap">El vino del día · Viernes 4 de diciembre</div>
    <div style="display:flex;gap:44px;align-items:center;flex:1;margin-top:6px">
      <img src="${foto}" style="height:800px;margin-left:34px;filter:drop-shadow(0 18px 22px rgba(26,41,84,.22))">
      <div style="flex:1">
        <div class="h" style="font-size:76px;white-space:nowrap">Bouza do Rei<i>Albariño.</i></div>
        <div class="q" style="margin-top:14px;font-size:29px">Rías Baixas · Val do Salnés</div>
        <div style="height:26px"></div>${rule}<div style="height:24px"></div>
        <div class="p" style="font-size:31px">100% Albariño de Galicia. Nariz fragante y muy intensa, floral y frutal; en boca suave, amplio y sabroso, de final fino.</div>
        <div style="height:34px"></div>
        <div class="tbl"><div class="tr" style="padding:20px 0"><span class="k">Solo hoy</span><span class="v" style="font-size:42px;font-style:italic;color:#A8843A;white-space:nowrap">Cata en la boutique</span></div></div>
      </div>
    </div>
    <div class="foot"><span>Hoy de 10:00 a 20:00</span><b>Centro, La Paz</b></div>`);

await render({ 'vino-del-dia-bouza-do-rei-2026-12-04': [P, vdd] }, path.join(DIR, 'disenos'));
