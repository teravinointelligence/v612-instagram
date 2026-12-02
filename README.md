# V612 Instagram — Contenido Editorial

Repositorio de manifests, captions y estructura de bloques de publicaciones de Instagram para **V612 Wine Boutique La Paz BCS** (@v612wineboutique).

## Estructura

Cada bloque cubre ~12 publicaciones (2 semanas) con un tema editorial.

| Bloque | Fechas | Tema |
|--------|--------|------|
| Bloque 1 | Jul 7–19, 2026 | — |
| Bloque 2 | Jul 22–Ago 2, 2026 | Cuaderno de Cata |
| Bloque 3 | Ago 3–14, 2026 | Maridaje BCS |
| Bloque 4 | Sep 1–29, 2026 | Mes de la Patria + Vendimia VdG |
| Bloque 5 | Nov 11–14, 2026 | Ya abrimos (ubicación, horarios, pedidos) |
| Bloque 6 | Nov 17–19, 2026 | La historia del nombre |
| Bloque 7 | Nov 21–Dic 1, 2026 | Regala vino: posadas y regalos corporativos |
| Bloque 8 | Dic 5–12, 2026 | Contando historias: Gómez Cruzado |

Fuera de bloque: `efemerides/` (fechas del vino), `avisos/` (cierres y horarios), `promos/` (promociones de un día en tienda, p. ej. «El vino del día») y `destacados/` (vinos destacados de la semana, sin descuento).

**Desde diciembre 2026** el formato base es el Reel grabado en tienda. Las reglas están en `diciembre/BRIEF.md` (sin precios, sin el 624 159 9437, solo etiquetas con existencia en Tienda V612, nada sin aprobación de Sabrina) y las fichas semanales en `diciembre/fichas-*.md`.

## Cómo seedear un bloque

```bash
cd /path/to/v612-web
node --env-file=.env.local scripts/seed-instagram.mjs \
  --manifest="PATH/bloque3/manifest.json" \
  --start-date=2026-08-03 \
  --hour=7
```

- `--hour` es hora local Los Cabos (UTC-7, sin DST)
- El script sube imágenes a Cloudflare R2 (`media.v612.mx`) e inserta en Supabase `ig_posts`
- Las fotos de botellas vienen de Google Drive carpeta "NUEVOS" (compartida por fer@freakteam.mx)
- Las imágenes de lifestyle/educación se generan con Higgsfield (sin botellas inventadas)

## Reglas editoriales

- Diseño: seguir `GUIA-ESTILO.md` (navy + dorado, Cormorant Garamond, sin Bebas; para producto, paleta extendida burdeos / olivo / terracota)

- **Nunca** usar imágenes de botellas generadas por IA — solo fotos reales del portafolio
- No repetir marcas entre bloques consecutivos
- Alternar: post de producto → post educativo/lifestyle
- Publicar 7am Los Cabos (14:00 UTC)
- Hashtags: siempre incluir `#V612WineBoutique` y `#MaridajeBCS` (o el tema del bloque)

## Diseños tipográficos (Bloque 5)

`bloque5/build.mjs` genera los JPG de feed (1080×1350) y stories (1080×1920) con la paleta del logo:
navy `#1A2954`, dorado `#C9A24C`, marfil `#F4ECD8`; tipografías Cormorant Garamond + Jost (Cinzel solo en el logo).

```bash
npm i playwright   # solo si no está instalado
node bloque5/build.mjs   # escribe bloque5/disenos/*.jpg (ignorados por git)
```

Los datos de tienda (dirección, horario, WhatsApp) están en la constante `T` del script.

A partir del Bloque 6 los diseños usan la plantilla común `lib/estilo.mjs` (`node bloque6/build.mjs`).
