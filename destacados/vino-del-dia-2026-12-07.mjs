// El vino del día · lunes 7 de diciembre de 2026 · P.E. Dopff & Fils Riesling (ALSACERIES), Riquewihr, Alsacia.
// Mismo formato que los vinos del día del 30 nov, 1, 4 y 5 dic (solo cata en la boutique, sin descuento).
// Foto: catálogo V612 (storage product-images/ALSACERIES.jpg, 600×800), fondo recortado con rembg (isnet-general-use)
// → fotos/ALSACERIES-pe-dopff-riesling.png (142×685). Original en fotos/ALSACERIES-pe-dopff-riesling-catalogo.jpg.
// No hay sitio del productor con packshot; el de Vivino trae marca de agua y un sello de «750ml», por eso se usó el del catálogo.
// Ficha: Vivino «Dopff & Fils Riesling» (w/1195821): chabacano, durazno y miel; acidez fresca; con cerdo, pescado,
// comida especiada y embutidos. No se dice «seco»: Vivino lo registra en versiones seca y semiseca.
// Fondo: dos variantes para que Sabrina elija (el feed trae terracota el 6 dic y crema el 8 dic con Viña Dorana):
//   crema — el formato de siempre del vino del día; repite fondo con el carrusel de mañana.
//   olivo — no repite; la botella se lee clara (vidrio verde claro con vino blanco, cápsula y etiqueta naranjas).
// Uso: node destacados/vino-del-dia-2026-12-07.mjs → destacados/disenos/vino-del-dia-dopff-riesling-2026-12-07-{crema,olivo}.jpg
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { P, TEMAS, pageCrema, lockCrema, rule, pageTema, lockTema, ruleTema, render } from '../lib/estilo.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const foto = `data:image/png;base64,${readFileSync(path.join(DIR, 'fotos', 'ALSACERIES-pe-dopff-riesling.png')).toString('base64')}`;

const cuerpo = ({ lockHtml, ruleHtml, oro, sombra }) => `
    ${lockHtml}
    <div style="height:36px"></div>
    <div class="eyebrow" style="white-space:nowrap">El vino del día · Lunes 7 de diciembre</div>
    <div style="display:flex;gap:64px;align-items:center;flex:1;margin-top:6px">
      <img src="${foto}" style="height:780px;margin-left:56px;filter:drop-shadow(${sombra})">
      <div style="flex:1">
        <div class="h" style="font-size:78px;white-space:nowrap">P.E. Dopff<i>Riesling.</i></div>
        <div class="q" style="margin-top:14px;font-size:29px">Riquewihr · Alsacia, Francia</div>
        <div style="height:26px"></div>${ruleHtml}<div style="height:24px"></div>
        <div class="p" style="font-size:31px">Chabacano, durazno y un toque de miel, con acidez fresca. Para pescado y comida con chile.</div>
        <div style="height:34px"></div>
        <div class="tbl"><div class="tr" style="padding:20px 0"><span class="k">Solo hoy</span><span class="v" style="font-size:42px;font-style:italic;color:${oro};white-space:nowrap">Cata en la boutique</span></div></div>
      </div>
    </div>
    <div class="foot"><span>Hoy de 10:00 a 20:00</span><b>Centro, La Paz</b></div>`;

const crema = pageCrema(P, '', cuerpo({ lockHtml: lockCrema, ruleHtml: rule, oro: '#A8843A', sombra: '0 18px 22px rgba(26,41,84,.22)' }));
const olivo = pageTema(P, 'olivo', '', cuerpo({ lockHtml: lockTema('olivo'), ruleHtml: ruleTema('olivo'), oro: TEMAS.olivo.ac, sombra: '0 20px 26px rgba(0,0,0,.35)' }));

await render({
  'vino-del-dia-dopff-riesling-2026-12-07-crema': [P, crema],
  'vino-del-dia-dopff-riesling-2026-12-07-olivo': [P, olivo],
}, path.join(DIR, 'disenos'));
