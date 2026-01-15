---
title: Anexos y Descargas
---

# Anexos y Descargas

Documentación técnica, capas GeoJSON, metodología y comandos de regeneración.

---

## 📥 Descargas de Capas QGIS

<div class="card">
  <h2>Capas Geoestadísticas Disponibles</h2>
  <p>Todas las capas están en formato <strong>GeoJSON + estilos QML</strong> para uso en QGIS 3.28 o superior.</p>
  <p><strong>Directorio:</strong> <code>data/qgis_layers_paragon/adan/</code></p>
</div>

### Capas Principales

<table>
  <thead>
    <tr><th>#</th><th>Capa</th><th>Descripción</th><th>Features</th></tr>
  </thead>
  <tbody>
    <tr><td>01</td><td><code>01_adan_sitio_terreno.geojson</code></td><td>Punto de ubicación del terreno</td><td>1</td></tr>
    <tr><td>02</td><td><code>02_adan_buffers_analisis.geojson</code></td><td>Buffers de análisis (100m - 5km)</td><td>6</td></tr>
    <tr><td>03</td><td><code>03_adan_agebs_nse.geojson</code></td><td>AGEBs con NSE (5km radio)</td><td>91</td></tr>
    <tr><td>06</td><td><code>06_adan_indicadores_buffer.geojson</code></td><td>Indicadores demográficos por buffer</td><td>6</td></tr>
    <tr><td>07</td><td><code>07_adan_poligono_terreno.geojson</code></td><td>Polígono del terreno (KMZ)</td><td>1</td></tr>
    <tr><td>08</td><td><code>08_adan_isocronas_here.geojson</code></td><td>Isócronas HERE (5/10/15 min)</td><td>3</td></tr>
    <tr><td>09</td><td><code>09_adan_denue_completo.geojson</code></td><td>DENUE completo</td><td>Variable</td></tr>
    <tr><td>10</td><td><code>10_adan_heatmap_competencia.geojson</code></td><td>Heatmap densidad competencia</td><td>Variable</td></tr>
    <tr><td>12</td><td><code>12_adan_nse_componentes.geojson</code></td><td>Componentes NSE</td><td>91</td></tr>
  </tbody>
</table>

---

## 🔄 Comandos de Regeneración

### Regenerar Capas QGIS

```bash
# Para proyecto específico
python scripts/paragon_qgis_all_layers.py --project adan

# Para todos los proyectos Paragon
python scripts/paragon_qgis_all_layers.py --all
```

### Regenerar Mapas de Alta Calidad

```bash
# Mapas PNG 300 DPI
python scripts/paragon_qgis_map_images.py --project adan --dpi 300
```

---

## 📚 Metodología

Ver documentación completa en la carpeta `data/qgis_layers_paragon/adan/README.md`.

### Fuentes de Datos

- **SCINCE 2020** (INEGI) - Población y demografía
- **DENUE 2024** (INEGI) - Establecimientos económicos
- **HERE Routing API** - Isócronas premium
- **Modelo NSE STRTGY** - Índice socioeconómico

---

<div class="note">
  <strong>Versión:</strong> 1.0 | <strong>Fecha:</strong> Diciembre 2024 | <strong>Framework:</strong> Observable Framework
</div>

