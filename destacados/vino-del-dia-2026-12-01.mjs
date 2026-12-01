// El vino del día · martes 1 de diciembre de 2026 · Bruma Plan B Tinto GSM (+N) 2023 (BRUPLABTI).
// Mismo formato que el vino del día del 30 nov (destacados/build.mjs): crema, solo cata en la boutique, sin descuento.
// Foto: packshot oficial de la tienda de Bruma (PlanB_TintoGSMN_Frente.png), fondo transparente, recortado.
// Ficha: brumawineresort.com/tiendavinos/p/plan-b-tinto — Grenache, Syrah, Mourvèdre + Nebbiolo; Rancho Bruma;
// 9 meses en madera francesa; enología Lulú Martínez.
// Uso: node destacados/vino-del-dia-2026-12-01.mjs → destacados/disenos/vino-del-dia-plan-b-2026-12-01.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, pageCrema, lockCrema, rule, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const foto = `data:image/png;base64,${readFileSync(path.join(DIR, 'fotos', 'BRUPLABTI-plan-b-tinto.png')).toString('base64')}`;

const vdd = pageCrema(P, '', `
    ${lockCrema}
    <div style="height:36px"></div>
    <div class="eyebrow" style="white-space:nowrap">El vino del día · Martes 1 de diciembre</div>
    <div style="display:flex;gap:44px;align-items:center;flex:1;margin-top:6px">
      <img src="${foto}" style="height:780px;margin-left:24px;filter:drop-shadow(0 18px 22px rgba(26,41,84,.22))">
      <div style="flex:1">
        <div class="h" style="font-size:76px;white-space:nowrap">Bruma Plan B<i>Tinto.</i></div>
        <div class="q" style="margin-top:14px;font-size:29px">Valle de Guadalupe · Lulú Martínez</div>
        <div style="height:26px"></div>${rule}<div style="height:24px"></div>
        <div class="p" style="font-size:31px">Garnacha, Syrah y Mourvèdre con un toque de Nebbiolo. Cereza, violeta y regaliz; nueve meses en madera francesa.</div>
        <div style="height:34px"></div>
        <div class="tbl"><div class="tr" style="padding:20px 0"><span class="k">Solo hoy</span><span class="v" style="font-size:42px;font-style:italic;color:#A8843A;white-space:nowrap">Cata en la boutique</span></div></div>
      </div>
    </div>
    <div class="foot"><span>Hoy de 10:00 a 20:00</span><b>Centro, La Paz</b></div>`);

await render({ 'vino-del-dia-plan-b-2026-12-01': [P, vdd] }, path.join(DIR, 'disenos'));
