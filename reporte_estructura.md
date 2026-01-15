# Estructura ideal del reporte Observable HQ - Paragon | Adan

## Objetivo del proyecto
- Definir uso optimo (residencial, salud o comercial) minimizando riesgo para inversionistas con evidencia geoestadistica y base de datos para el master plan.

## Sitemap propuesto (paginas)
- `index`: portada con objetivo, CTA a descarga de capas y tarjetas de hallazgos.
- `resumen-ejecutivo`: decision (go/refinar/no-go), ROI/risgo, supuestos clave.
- `ficha-sitio`: coordenadas, foto/render, mapa de ubicacion y radios (layers 01, 02, 07).
- `demanda-nse`: coropleta NSE por AGEB, barras de distribucion NSE, indicadores por buffer (03, 06, 12).
- `accesibilidad`: isocronas 5/10/15 min con poblacion y establecimientos dentro (08 + 06/09).
- `competencia-vocacion`: heatmap competencia + puntos DENUE filtrables; ranking de brechas (09, 10).
- `vocacion-uso`: comparativa de tres usos con KPIs por buffer (poblacion, NSE, competencia relevante).
- `benchmark`: zonas analogas con KPIs comparables; mini-cards con evidencia.
- `mapas-hq`: inserta PNG 300 DPI generados (ubicacion_radios, nse_coropleta, poligono_contexto).
- `anexos`: descargas GeoJSON/QML, metodologia, comandos de regeneracion.

## Graficos y mapas clave
- Mapa ubicacion + buffers + poligono (01_adan_sitio_terreno, 02_adan_buffers_analisis, 07_adan_poligono_terreno).
- Coropleta NSE (03_adan_agebs_nse) con leyenda AMAI.
- Indicadores por buffer (06_adan_indicadores_buffer) en tabla y barras apiladas.
- Isocronas HERE (08_adan_isocronas_here) con tarjetas de poblacion/POIs.
- Puntos y heatmap competencia (09_adan_denue_completo, 10_adan_heatmap_competencia) con filtros por categoria.
- Brechas categoria: barras densidad esperada vs observada (derivado de 09 + poblacion).

## Descargas y datos
- GeoJSON + QML: all layers 01-12.
- Mapas PNG 300 DPI listos para presentacion (ubicacion_radios, nse_coropleta, poligono_contexto).
- Comandos: `python scripts/paragon_qgis_map_images.py --project adan --dpi 300`.

