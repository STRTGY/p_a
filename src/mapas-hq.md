---
title: Mapas de Alta Calidad
---

# Mapas Cartográficos de Alta Calidad

Mapas estáticos PNG 300 DPI listos para presentaciones e impresión.

---

## 📋 Mapas Generados

Los siguientes mapas han sido generados con calidad de impresión (300 DPI) y están disponibles para descarga directa.

---

### 01. Ubicación y Radios de Influencia

<div class="card">
  <h3>📍 Mapa de Ubicación</h3>
  <p><strong>Archivo:</strong> <code>01_ubicacion_radios.png</code></p>
  <p><strong>Tamaño:</strong> ~2.5 MB</p>
  
  <h4>Contenido:</h4>
  <ul>
    <li>Ubicación del sitio con marcador destacado</li>
    <li>Buffers de análisis: 100m, 250m, 500m, 1000m, 2000m, 3000m</li>
    <li>Basemap de calles (CartoDB Positron)</li>
    <li>Rosa de los vientos profesional</li>
    <li>Escala gráfica métrica</li>
    <li>Leyenda de radios con codificación de colores</li>
  </ul>
  
  <p><strong>Uso recomendado:</strong> Presentación inicial del proyecto, contexto geográfico general</p>
</div>

<!-- Placeholder para imagen -->
<div class="note">
  <strong>Imagen próximamente:</strong> Se integrará FileAttachment para mostrar el PNG directamente.
</div>

---

### 02. Nivel Socioeconómico por AGEB

<div class="card">
  <h3>💰 Mapa Coropleta NSE</h3>
  <p><strong>Archivo:</strong> <code>02_nse_coropleta.png</code></p>
  <p><strong>Tamaño:</strong> ~1.4 MB</p>
  
  <h4>Contenido:</h4>
  <ul>
    <li>Mapa coroplético con clasificación NSE (AMAI)</li>
    <li>Colores estándar: AB (Alto), C+ (Medio Alto), C (Medio), D+ (Medio Bajo), D/E (Bajo)</li>
    <li>AGEBs con bordes contrastados</li>
    <li>Sitio del proyecto marcado</li>
    <li>Basemap sutil de contexto (30% opacidad)</li>
  </ul>
  
  <p><strong>Uso recomendado:</strong> Análisis demográfico, perfilamiento de mercado objetivo</p>
</div>

---

### 06. Polígono del Terreno con Contexto

<div class="card">
  <h3>🗺️ Polígono y Contexto Urbano</h3>
  <p><strong>Archivo:</strong> <code>06_poligono_contexto.png</code></p>
  <p><strong>Tamaño:</strong> ~989 KB</p>
  
  <h4>Contenido:</h4>
  <ul>
    <li>Polígono del predio en azul STRTGY con transparencia</li>
    <li>Borde grueso para énfasis (4px)</li>
    <li>Basemap detallado (zoom 17) mostrando calles y edificios</li>
    <li>Establecimientos DENUE cercanos (radio 500m)</li>
    <li>Área calculada en m²</li>
    <li>Sitio central marcado</li>
  </ul>
  
  <p><strong>Uso recomendado:</strong> Análisis del predio, visualización de área construible, contexto de competencia inmediata</p>
</div>

---

## 🎨 Características de Diseño

### Branding STRTGY

<div class="grid grid-cols-2">
  <div class="card">
    <h3>Colores Corporativos</h3>
    <ul>
      <li><strong>#0066FF</strong> - Azul STRTGY (primario)</li>
      <li><strong>#00C896</strong> - Verde STRTGY (secundario)</li>
      <li><strong>#FF6B35</strong> - Coral (acento para sitio)</li>
      <li><strong>#1A1A1A</strong> - Oscuro (textos)</li>
    </ul>
  </div>
  <div class="card">
    <h3>Elementos Cartográficos</h3>
    <ul>
      <li>Rosa de los vientos circular con 'N' destacada</li>
      <li>Escala gráfica métrica ajustada automáticamente</li>
      <li>Leyendas con cuadros blancos y borde azul</li>
      <li>Títulos con branding STRTGY</li>
    </ul>
  </div>
</div>

---

## 📐 Especificaciones Técnicas

<div class="card">
  <h3>Detalles de Exportación</h3>
  <table>
    <tr><td><strong>Formato:</strong></td><td>PNG</td></tr>
    <tr><td><strong>Resolución:</strong></td><td>300 DPI (impresión de alta calidad)</td></tr>
    <tr><td><strong>Dimensiones:</strong></td><td>3600 x 2700 píxeles (12" x 9" a 300 DPI)</td></tr>
    <tr><td><strong>CRS Visualización:</strong></td><td>EPSG:3857 (Web Mercator)</td></tr>
    <tr><td><strong>CRS Análisis:</strong></td><td>EPSG:6372 (México oficial) para cálculos</td></tr>
    <tr><td><strong>Basemap:</strong></td><td>CartoDB Positron (claro) y PositronNoLabels (coropléticas)</td></tr>
  </table>
</div>

---

## 🚀 Uso de los Mapas

### Para Presentaciones PowerPoint/Keynote

1. Insertar como imagen de alta resolución
2. Tamaño recomendado: ancho completo de diapositiva
3. Sin necesidad de compresión adicional

### Para Impresión

- **Tamaño sugerido:** Carta (8.5" x 11") o A4
- **Calidad:** 300 DPI es óptimo para impresión offset
- **Formato de salida:** Mantener PNG o convertir a PDF para vector

### Para Documentos

- Compatible con Word, Google Docs, InDesign
- Mantiene calidad al escalar hasta 150%
- Recomendado: Centrar en página con epígrafe descriptivo

---

## 🔄 Regeneración de Mapas

Para regenerar o actualizar los mapas:

```bash
# Proyecto específico
python scripts/paragon_qgis_map_images.py --project adan --dpi 300

# Todos los proyectos Paragon
python scripts/paragon_qgis_map_images.py --all --dpi 300

# Mayor resolución para pósters
python scripts/paragon_qgis_map_images.py --project adan --dpi 600
```

---

## 📥 Descarga de Mapas

<div class="note">
  <strong>Ubicación de archivos:</strong> <code>data/qgis_layers_paragon/adan/maps/</code>
  
  <p>Los archivos PNG están listos para uso inmediato. Revise el archivo <code>README_MAPS.md</code> en el mismo directorio para información detallada sobre cada mapa.</p>
</div>

---

<div class="tip">
  <strong>Proceso iterativo:</strong> Estos mapas fueron generados mediante 5 ciclos de refinamiento para optimizar colores, tipografía, zoom y visibilidad de elementos.
</div>

