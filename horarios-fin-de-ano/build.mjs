// Aviso de horarios de fin de año 2026 — V612 Wine Boutique.
//
// Por qué: entre el 20 de diciembre y el 1 de enero la gente sí busca
// «¿a qué hora cierran?». Es el único post de la temporada que alguien
// consulta en lugar de solo pasarle encima. Feed 4:5 + story 9:16.
//
// Fondo navy: GUIA-ESTILO.md reserva el navy para «avisos, horarios y
// servicios (la voz de la casa)». El post anterior del feed (14 dic, Ayala)
// fue terracota, así que no se repite fondo.
//
// Horario base confirmado por Sabrina el 2026-11-11 (bloque5/manifest.json):
// lunes a sábado 10:00–20:00, domingo cerrado.
//
// ⚠ Los horarios del 24, 25, 31 y 1 de enero son SUPUESTOS a confirmar.
// No publicar sin que Sabrina los valide: un horario equivocado manda a un
// cliente a una puerta cerrada.
//
// Uso: node horarios-fin-de-ano/build.mjs → horarios-fin-de-ano/disenos/*.jpg
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { P, S, TIENDA, lock, rule, page, render } from '../lib/estilo.mjs';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'disenos');

// Días de excepción. El resto de la quincena corre con el horario de siempre.
const FILAS = [
  ['Jue 24 · Nochebuena', '10:00 — 16:00'],
  ['Vie 25 · Navidad', 'Cerrado'],
  ['Jue 31 · Fin de año', '10:00 — 16:00'],
  ['Vie 1 de enero', 'Cerrado'],
];

const aviso = (size, top = 0, bottom = 0) => {
  const story = size === S;
  const hz = story ? 98 : 88;        // titular
  const vz = story ? 44 : 38;         // filas de la tabla
  const pad = story ? 30 : 23;        // alto de cada fila
  // En 4:5 no cabe la bajada sin encimar el logo; el titular ya la dice.
  const bajada = story
    ? `<div class="p" style="font-size:46px">Toma nota de los días<br>que cambian.</div><div style="height:50px"></div>`
    : '';
  return page(size, 'mid', `
    <div style="height:${top}px"></div>${lock}
    <div style="height:${story ? 56 : 54}px"></div>
    ${story ? '<div class="grow"></div>' : ''}
    <div class="eyebrow">Aviso · Horarios</div>
    <div class="h" style="font-size:${hz}px;margin-top:${story ? 40 : 28}px">Nuestros horarios<i>de fin de año.</i></div>
    <div style="height:${story ? 48 : 32}px"></div>${rule}<div style="height:${story ? 42 : 30}px"></div>
    ${bajada}
    <div class="tbl" style="text-align:left">${FILAS.map(([k, v]) =>
      `<div class="tr" style="padding:${pad}px 0"><span class="t" style="font-size:${vz}px">${k}</span><span class="v" style="font-size:${vz}px;color:#C9A24C;font-style:italic">${v}</span></div>`).join('')}</div>
    <div style="height:${story ? 46 : 30}px"></div>
    <div class="q" style="font-size:${story ? 34 : 29}px">El resto de los días, lunes a sábado<br>de 10:00 a 20:00. Domingos cerrado.</div>
    <div class="grow"></div>
    <div style="height:${story ? 56 : 28}px"></div>
    <div class="foot" style="justify-content:center"><span>${TIENDA.direccion}</span></div><div style="height:${bottom}px"></div>`);
};

await render({
  'horarios-fin-de-ano': [P, aviso(P)],
  'story-horarios-fin-de-ano': [S, aviso(S, 130, 250)],
}, OUT);
