// TERAVINO · CWG Live — clasificación completa por varietal. Feed 4:5 (1080x1350).
// Misma marca que build.mjs: marfil #F6EFE4, carmesí #A91E3A, dorado #C9A96E, Playfair Display + Jost.
//
// DATOS: transcritos literalmente de las stories de @cabowineguys guardadas en
// fuente/cwg-clasificacion-pinot-noir.jpg y fuente/cwg-clasificacion-sauvignon-blanc.jpg.
// Solo se normalizó ortografía de nombres propios (acentos y mayúsculas de denominaciones:
// «cote dór» → «Côte d'Or», «Les favieres» → «Les Favières», «Cantina tramin» → «Cantina Tramin»,
// «Chateau de Rochemorin» → «Château de Rochemorin»). Ni un puntaje ni una añada se tocaron.
// La añada «2026» del Morey-Saint-Denis es la que publicó CWG; parece errata suya, se reproduce
// tal cual porque la regla es no inventar ni corregir datos de la fuente.
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const DIR = path.dirname(new URL(import.meta.url).pathname);
const P = [1080, 1350];
const S = [1080, 1920];  // story: zonas seguras ~210px arriba / ~230px abajo
const C = { marfil: '#F6EFE4', carmesi: '#A91E3A', dorado: '#C9A96E', tinta: '#241F1C' };

const b64 = (f) => `data:image/png;base64,${fs.readFileSync(path.join(DIR, f)).toString('base64')}`;
const LOGO = b64('fotos/logo-teravino.png');
const logo = (w = 178) => `<img class="logo" src="${LOGO}" style="width:${w}px">`;
const CWG = '<span class="hdl">@cabowineguys</span>';

const css = (w, h) => `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px}
body{background:${C.marfil};color:${C.tinta};font-family:'Playfair Display',Georgia,serif;
  font-variant-numeric:lining-nums;position:relative;overflow:hidden}
.logo{mix-blend-mode:multiply;display:block}
.frame{position:absolute;inset:54px;border:1px solid rgba(201,169,110,.55);pointer-events:none}
.wrap{position:absolute;inset:54px;display:flex;flex-direction:column;padding:68px 76px 60px}
body.story .wrap{padding:206px 70px 226px}
body.story .h{font-size:96px}
body.story .fila{padding:28px 16px}
body.story .nom{font-size:33px}
body.story .pts{font-size:32px}
body.story .nota{font-size:28px;margin-top:40px}
.eyebrow{font-family:'Jost',sans-serif;font-weight:500;font-size:19px;letter-spacing:.34em;
  text-transform:uppercase;color:${C.carmesi}}
.h{font-weight:500;line-height:1.0;letter-spacing:-.015em;font-size:88px}
.bajada{font-family:'Jost',sans-serif;font-size:19px;letter-spacing:.2em;text-transform:uppercase;
  color:rgba(36,31,28,.56);margin-top:18px}
.tabla{width:100%;margin-top:34px;border-top:1px solid rgba(201,169,110,.55)}
.fila{display:flex;align-items:center;gap:30px;padding:21px 16px;
  border-bottom:1px solid rgba(201,169,110,.55)}
.num{font-family:'Jost',sans-serif;font-weight:500;font-size:23px;width:44px;flex:0 0 44px;
  color:rgba(36,31,28,.45)}
.nom{flex:1;font-size:30px;line-height:1.2;color:rgba(36,31,28,.88)}
.pts{font-family:'Jost',sans-serif;font-weight:500;font-size:29px;flex:0 0 auto;
  color:rgba(36,31,28,.58)}
.fila.nuestro{background:rgba(169,30,58,.06)}
.fila.nuestro .num,.fila.nuestro .pts{color:${C.carmesi}}
.fila.nuestro .nom{color:${C.carmesi};font-weight:600}
.tag{font-family:'Jost',sans-serif;font-weight:500;font-size:14px;letter-spacing:.28em;
  text-transform:uppercase;color:${C.carmesi};display:block;margin-top:9px}
.nota{font-size:26px;font-style:italic;color:rgba(36,31,28,.68);margin-top:28px;line-height:1.42}
.nota b{font-weight:500;font-style:italic;color:${C.carmesi}}
.rule{display:flex;align-items:center;gap:18px;width:100%}
.rule i{height:1px;flex:1;background:rgba(201,169,110,.65)}
.rule b{width:7px;height:7px;transform:rotate(45deg);background:${C.dorado};display:block}
.grow{flex:1}
.pie{font-family:'Jost',sans-serif;font-weight:500;font-size:18px;letter-spacing:.26em;
  text-transform:uppercase;color:rgba(36,31,28,.58);display:flex;justify-content:space-between;
  align-items:flex-end;width:100%;gap:24px}
.hdl{text-transform:none;letter-spacing:.06em;color:${C.carmesi};font-size:20px}
`;

const fila = (v) => `
  <div class="fila${v.nuestro ? ' nuestro' : ''}">
    <div class="num">${v.pos}.</div>
    <div class="nom">${v.nombre}${v.nuestro ? '<span class="tag">Portafolio TERAVINO</span>' : ''}</div>
    <div class="pts">${v.pts}</div>
  </div>`;

const lamina = ({ varietal, bajada, vinos, nota, size = P, story = false }) =>
  `<!doctype html><html><head><meta charset="utf-8"><style>${css(...size)}</style></head>
   <body class="${story ? 'story' : ''}"><div class="frame"></div><div class="wrap">
     <div class="eyebrow">Clasificación · CWG Live</div>
     <div style="height:26px"></div>
     <h1 class="h">${varietal}</h1>
     <div class="bajada">${bajada}</div>
     <div class="tabla">${vinos.map(fila).join('')}</div>
     ${nota ? `<div class="nota">${nota}</div>` : ''}
     <div class="grow"></div>
     <div class="rule" style="margin-bottom:30px"><i></i><b></b><i></i></div>
     <div class="pie"><span>Cata a ciegas de ${CWG}</span>${logo(178)}</div>
   </div></body></html>`;

const D_PINOT = {
  varietal: 'Pinot Noir',
  bajada: 'Cata a ciegas · 6 vinos en competencia',
  vinos: [
    { pos: 1, nombre: 'Brewer-Clifton Sta. Rita Hills, Pinot Noir 2021', pts: '92.17', nuestro: true },
    { pos: 2, nombre: 'Olivier Guyot Marsannay Les Favières 2022', pts: '86.33' },
    { pos: 3, nombre: "Edouard Delaunay Bourgogne Côte d&rsquo;Or Pinot Noir", pts: '85.67' },
    { pos: 4, nombre: 'Domaine Michel Magnien Morey-Saint-Denis Premier Cru Chaffots 2026', pts: '85.33' },
    { pos: 5, nombre: 'Cantina Tramin Maglen, Pinot Nero 2020', pts: '84.17' },
    { pos: 6, nombre: 'Adelsheim, Willamette Valley, Pinot Noir 2023', pts: '81.50' },
  ],
  nota: '<b>Seis grandes vinos en la mesa.</b><br>Ganar a ciegas entre ellos dice mucho: 5.83 puntos de ventaja.',
};

const D_SAUVIGNON = {
  varietal: 'Sauvignon Blanc',
  bajada: 'Cata a ciegas · 6 vinos en competencia',
  vinos: [
    { pos: 1, nombre: 'Le Piton Sancerre 2023', pts: '84.50', nuestro: true },
    { pos: 1, nombre: 'Château de Rochemorin Blanc 2023', pts: '84.50' },
    { pos: 3, nombre: 'Blanc de Lynch-Bages 2023', pts: '84.33' },
    { pos: 4, nombre: 'Silverado Miller Ranch, Sauvignon Blanc 2022', pts: '82.50' },
    { pos: 4, nombre: 'Craggy Range, Te Muna, Sauvignon Blanc 2024', pts: '82.50' },
    { pos: 6, nombre: 'Pierre Martin, Sancerre 2023', pts: '75.67' },
  ],
  nota: '<b>Seis grandes vinos en la mesa.</b><br>Ganar a ciegas entre ellos dice mucho: empate en el primer lugar.',
};

const designs = {
  'cwg-04-clasificacion-pinot-noir':            [P, lamina(D_PINOT)],
  'cwg-05-clasificacion-sauvignon-blanc':       [P, lamina(D_SAUVIGNON)],
  'cwg-04-clasificacion-pinot-noir-story':      [S, lamina({ ...D_PINOT, size: S, story: true })],
  'cwg-05-clasificacion-sauvignon-blanc-story': [S, lamina({ ...D_SAUVIGNON, size: S, story: true })],
};

const out = path.join(DIR, 'disenos');
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [name, [size, html]] of Object.entries(designs)) {
  const pg = await browser.newPage({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 1 });
  await pg.setContent(html, { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  const over = await pg.evaluate(() => { const e = document.querySelector('.wrap'); return e.scrollHeight - e.clientHeight; });
  if (over > 0) console.warn(`⚠ ${name}: desborde ${over}px`);
  await pg.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 95 });
  await pg.close();
  console.log('ok', name);
}
await browser.close();
