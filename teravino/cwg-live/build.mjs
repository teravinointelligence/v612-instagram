// TERAVINO · CWG Live — cata a ciegas. Feed 4:5 (1080x1350) y story 9:16 (1080x1920).
// Marca: marfil #F6EFE4, carmesí #A91E3A, dorado #C9A96E. Serif editorial (Playfair Display) + Jost.
// Fotos: SOLO packshots reales. fotos/brewer-clifton-pinot-noir-2021.png = packshot oficial de
// bygregbrewer.com (página del producto 2021, SKU 50021634SX). No existe packshot de Le Piton:
// su lámina es tipográfica y centrada a propósito, para que no se lea como un hueco.
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const DIR = path.dirname(new URL(import.meta.url).pathname);
const P = [1080, 1350], S = [1080, 1920];
const C = { marfil: '#F6EFE4', carmesi: '#A91E3A', dorado: '#C9A96E', tinta: '#241F1C' };

const b64 = (f) => `data:image/png;base64,${fs.readFileSync(path.join(DIR, f)).toString('base64')}`;
const LOGO = b64('fotos/logo-teravino.png');
const BOTELLA_PINOT = b64('fotos/brewer-clifton-pinot-noir-2021.png');
const BOTELLA_PITON = b64('fotos/le-piton-sancerre-2023.png');

// Logo oficial sobre marfil: multiply funde el blanco del PNG sin alterar el carmesí.
const logo = (w = 300) => `<img class="logo" src="${LOGO}" style="width:${w}px">`;
const CWG = '<span class="hdl">@cabowineguys</span>';

const css = (w, h) => `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@400;500&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px}
body{background:${C.marfil};color:${C.tinta};font-family:'Playfair Display',Georgia,serif;
  font-variant-numeric:lining-nums;position:relative;overflow:hidden}
.logo{mix-blend-mode:multiply;display:block}
.botella{display:block}
.frame{position:absolute;inset:54px;border:1px solid rgba(201,169,110,.55);pointer-events:none}
.wrap{position:absolute;inset:54px;display:flex;flex-direction:column;padding:76px 82px 68px}
.wrap.mid{align-items:center;text-align:center}
.eyebrow{font-family:'Jost',sans-serif;font-weight:500;font-size:20px;letter-spacing:.34em;
  text-transform:uppercase;color:${C.carmesi}}
.h{font-weight:500;line-height:1.02;letter-spacing:-.01em;color:${C.tinta}}
.h i{font-style:italic;font-weight:400;color:${C.carmesi};display:block}
.p{font-size:40px;line-height:1.34;color:rgba(36,31,28,.82);text-wrap:balance}
.rule{display:flex;align-items:center;gap:18px;width:100%}
.rule i{height:1px;flex:1;background:rgba(201,169,110,.65)}
.rule b{width:7px;height:7px;transform:rotate(45deg);background:${C.dorado};display:block}
.grow{flex:1}
.pie{font-family:'Jost',sans-serif;font-weight:500;font-size:18px;letter-spacing:.26em;
  text-transform:uppercase;color:rgba(36,31,28,.58);display:flex;justify-content:space-between;
  align-items:flex-end;width:100%;gap:24px}
/* los @handles nunca van en versales */
.hdl{text-transform:none;letter-spacing:.06em;color:${C.carmesi};font-size:20px}
.pos{font-family:'Jost',sans-serif;font-weight:500;font-size:19px;letter-spacing:.3em;
  text-transform:uppercase;color:${C.carmesi};line-height:1.5}
.score{font-size:172px;line-height:.86;font-weight:500;color:${C.carmesi};letter-spacing:-.02em}
.ptos{font-family:'Jost',sans-serif;font-weight:400;font-size:20px;letter-spacing:.3em;
  text-transform:uppercase;color:rgba(36,31,28,.5);margin-top:18px}
.glosa{font-size:34px;font-style:italic;color:rgba(36,31,28,.72);line-height:1.3;margin-top:14px;text-wrap:balance}
.vino{font-size:60px;line-height:1.1;font-weight:500}
.vino em{font-style:italic;color:${C.carmesi};font-weight:400}
.sub{font-family:'Jost',sans-serif;font-size:20px;letter-spacing:.2em;text-transform:uppercase;
  color:rgba(36,31,28,.56);margin-top:16px}
`;

const page = (size, cls, body) =>
  `<!doctype html><html><head><meta charset="utf-8"><style>${css(...size)}</style></head>
   <body><div class="frame"></div><div class="wrap ${cls}">${body}</div></body></html>`;

/* ---------- 1. Portada ---------- */
const portada = page(P, 'mid', `
  <div class="grow"></div>
  ${logo(292)}
  <div style="height:62px"></div>
  <div class="eyebrow">Cata a ciegas · CWG Live</div>
  <div style="height:40px"></div>
  <h1 class="h" style="font-size:118px">Dos primeros<i>lugares.</i></h1>
  <div style="height:46px"></div>
  <div class="rule" style="width:260px"><i></i><b></b><i></i></div>
  <div style="height:46px"></div>
  <div class="p" style="max-width:760px">Dos vinos de nuestro portafolio encabezaron su categoría en la cata a ciegas de Cabo Wine Guys.</div>
  <div class="grow"></div>
  <div class="pie" style="justify-content:center"><span>Desliza&nbsp;&nbsp;→</span></div>
`);

/* ---------- 2. Lámina con packshot real ---------- */
const laminaFoto = ({ pos, score, glosa, vino, origen, foto }) => page(P, '', `
  <div class="eyebrow">Cata a ciegas · CWG Live</div>
  <div style="height:30px"></div>
  <div style="display:flex;gap:52px;align-items:center;flex:1">
    <img class="botella" src="${foto}" style="height:730px;flex:0 0 auto">
    <div style="flex:1">
      <div class="pos">${pos}</div>
      <div style="height:20px"></div>
      <div class="score">${score}</div>
      <div class="ptos">puntos</div>
      <div style="height:34px"></div>
      <div class="rule"><i></i><b></b><i></i></div>
      <div style="height:34px"></div>
      <div class="vino">${vino}</div>
      <div class="sub">${origen}</div>
      <div class="glosa">${glosa}</div>
    </div>
  </div>
  <div class="rule" style="margin-bottom:32px"><i></i><b></b><i></i></div>
  <div class="pie"><span>Cata a ciegas de ${CWG}</span>${logo(178)}</div>
`);

/* ---------- 3. Lámina tipográfica, centrada ---------- */
const laminaTipo = ({ pos, score, glosa, vino, origen }) => page(P, 'mid', `
  <div class="eyebrow">Cata a ciegas · CWG Live</div>
  <div class="grow"></div>
  <div class="pos">${pos}</div>
  <div style="height:26px"></div>
  <div class="score" style="font-size:230px">${score}</div>
  <div class="ptos">puntos</div>
  <div style="height:50px"></div>
  <div class="rule" style="width:300px"><i></i><b></b><i></i></div>
  <div style="height:50px"></div>
  <div class="vino" style="font-size:68px">${vino}</div>
  <div class="sub">${origen}</div>
  <div class="glosa" style="max-width:720px">${glosa}</div>
  <div class="grow"></div>
  <div class="rule" style="margin-bottom:32px"><i></i><b></b><i></i></div>
  <div class="pie"><span>Cata a ciegas de ${CWG}</span>${logo(178)}</div>
`);

/* ---------- Story ---------- */
const story = page(S, 'mid', `
  <div style="height:120px"></div>
  ${logo(300)}
  <div style="height:76px"></div>
  <div class="eyebrow">Cata a ciegas · CWG Live</div>
  <div style="height:40px"></div>
  <h1 class="h" style="font-size:120px">Dos primeros<i>lugares.</i></h1>
  <div style="height:62px"></div>
  <div class="rule" style="width:300px"><i></i><b></b><i></i></div>
  <div style="height:62px"></div>
  <div style="text-align:left;width:100%;max-width:780px">
    <div class="pos">1er lugar · Pinot Noir</div>
    <div class="vino" style="font-size:50px;margin-top:14px">Brewer-Clifton <em>Sta. Rita Hills</em> Pinot Noir 2021</div>
    <div class="ptos" style="margin-top:14px;color:${C.carmesi}">92.17 puntos</div>
    <div style="height:52px"></div>
    <div class="rule"><i></i><b></b><i></i></div>
    <div style="height:52px"></div>
    <div class="pos">1er lugar (empate) · Sauvignon Blanc</div>
    <div class="vino" style="font-size:50px;margin-top:14px">Le Piton <em>Sancerre</em> 2023</div>
    <div class="ptos" style="margin-top:14px;color:${C.carmesi}">84.50 puntos</div>
  </div>
  <div class="grow"></div>
  <div class="pie" style="justify-content:center"><span>Cata a ciegas de ${CWG}</span></div>
  <div style="height:200px"></div>
`);

const PINOT = {
  pos: '1er lugar · Pinot Noir',
  score: '92.17',
  glosa: 'Ganó con casi seis puntos de ventaja<br>sobre el segundo lugar.',
  vino: 'Brewer-Clifton<br><em>Sta. Rita Hills</em> Pinot Noir 2021',
  origen: 'Sta. Rita Hills · Santa Barbara, California',
};
const SANCERRE = {
  pos: '1er lugar (empate)<br>Sauvignon Blanc',
  score: '84.50',
  glosa: 'Primer lugar compartido en su categoría.',
  vino: 'Le Piton<br><em>Sancerre</em> 2023',
  origen: 'Sancerre · Loira, Francia',
};

const designs = {
  'cwg-01-portada': [P, portada],
  'cwg-02-pinot': [P, laminaFoto({ ...PINOT, foto: BOTELLA_PINOT })],
  'cwg-03-sancerre': [P, laminaFoto({ ...SANCERRE, foto: BOTELLA_PITON })],
  'cwg-story': [S, story],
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
