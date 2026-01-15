# Resumen Ejecutivo

```js
import {VerdictBadge, ROIIndicator, InsightCard, MetricCard} from "./components/InsightCard.js";
import {processDENUEAgrupado} from "./data/loaders.js";
import * as Plot from "npm:@observablehq/plot";

// Cargar datos narrativos
const narrative = await FileAttachment("./data/narrative.json").json();

// Cargar datos DENUE para calcular competencia
const denue_json = await FileAttachment("./data/layers/09_adan_denue_completo.geojson").json();
const denue_procesado = processDENUEAgrupado(denue_json);

// Calcular métricas de competencia
const establecimientos_1km = denue_procesado.total;
const densidad_comercial = Math.round(establecimientos_1km / 3.14); // estab/km²
const nivel_saturacion = densidad_comercial > 500 ? "Alta" : densidad_comercial > 200 ? "Media" : "Baja";

// Filtrar restaurantes F&B (SCIAN 72: Servicios de alojamiento temporal y de preparación de alimentos y bebidas)
const restaurantes_fb = denue_procesado.raw.filter(e => e.properties.codigo_act?.startsWith('72')).length;

// Top competidor (actividad más frecuente)
const top_competidor = denue_procesado.byActividad[0]?.actividad || "N/D";
```

Análisis de vocación y viabilidad para Centro Médico + Oficinas Profesionales - Terreno Adán en Ciudad Valles.

---

## 💡 Decisión Recomendada

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; max-width: 960px; margin: 2rem auto;">

```js
display(VerdictBadge({veredicto: narrative.executive_summary.veredicto, size: "large"}));
```

```js
display(ROIIndicator({
  rango: narrative.executive_summary.roi_estimado.rango,
  confianza: narrative.executive_summary.roi_estimado.confianza,
  horizonte: narrative.executive_summary.roi_estimado.horizonte
}));
```

</div>

<div class="card" style="max-width: 960px; margin: 2rem auto;">
  <p style="font-size: 18px; line-height: 1.8;">
    <strong>Recomendación:</strong> ${narrative.executive_summary.recomendacion_detalle}
  </p>
</div>

---

## 📈 Hallazgos Clave

<div class="grid grid-cols-2">

<div class="card">

### 1. Perfil de Demanda

- **Población alcanzable (1km):** ${narrative.demographics.poblacion_1km.toLocaleString()} habitantes
- **NSE predominante:** ${narrative.nse_analysis.tier_dominante} (Índice: ${narrative.nse_analysis.indice_1km.toFixed(1)})
- **Densidad poblacional:** ${Math.round(narrative.demographics.poblacion_1km / 3.14).toLocaleString()} hab/km²
- **Jóvenes 15-29:** ${narrative.demographics.poblacion_15_29_1km.toLocaleString()} (${((narrative.demographics.poblacion_15_29_1km / narrative.demographics.poblacion_1km) * 100).toFixed(1)}%)

</div>

<div class="card">

### 2. Competencia y Saturación

- **Establecimientos DENUE (1km):** ${establecimientos_1km.toLocaleString()} unidades
- **Densidad comercial:** ${densidad_comercial.toLocaleString()} estab/km² (${nivel_saturacion})
- **Restaurantes F&B:** ${restaurantes_fb} establecimientos
- **Top competidor:** ${top_competidor.substring(0, 50)}${top_competidor.length > 50 ? '...' : ''}

</div>

<div class="card">

### 3. Accesibilidad

- **Población 15 min (auto):** ~${Math.round(narrative.connectivity.isochrones[2].area_km2 * (narrative.demographics.poblacion_1km / 3.14)).toLocaleString()} habitantes (estimado)
- **Área alcanzable:** ${narrative.connectivity.isochrones[2].area_km2.toFixed(1)} km²
- **Eficiencia vs buffer:** ${narrative.connectivity.isochrones[2].eficiencia}%
- **Vialidades:** Carretera Federal, vialidades locales

</div>

<div class="card">

### 4. Vocación de Giros Afines

- **Score promedio (Top 10):** ${narrative.vocation_analysis.average_score.toFixed(2)} / 6.0
- **Ranking Paragon:** #${narrative.vocation_analysis.ranking_among_properties} de 5 propiedades
- **Vocación principal:** ${narrative.vocation_analysis.top_10_industries[0].nombre}
- **Score vocación ancla:** ${narrative.vocation_analysis.restaurante_gourmet_analysis.score}

</div>

</div>

---

## ✨ Hallazgos Estratégicos

```js
narrative.executive_summary.hallazgos.forEach(hallazgo => {
  display(InsightCard({
    titulo: hallazgo.titulo,
    descripcion: `${hallazgo.descripcion}${hallazgo.implicacion ? `\n\n**→ Implicación:** ${hallazgo.implicacion}` : ''}${hallazgo.oportunidad ? `\n\n**► Oportunidad:** ${hallazgo.oportunidad}` : ''}`,
    fuente: hallazgo.fuente,
    tipo: hallazgo.tipo || "info"
  }));
});
```

---

## ⚠️ Riesgos y Mitigantes

<div class="grid grid-cols-2">

<div class="card">

### 🔴 Riesgos Identificados

```js
{
  const riesgos = narrative.risks.slice(0, 3);
  riesgos.forEach((r, i) => {
    const color = r.probabilidad === 'Alta' ? 'error' : r.probabilidad === 'Media' ? 'warning' : 'success';
    display(InsightCard({
      titulo: `${i + 1}. ${r.tipo}`,
      descripcion: `${r.descripcion}\n\n**Probabilidad:** ${r.probabilidad} | **Impacto:** ${r.impacto}`,
      tipo: color
    }));
  });
}
```

</div>

<div class="card">

### 🟢 Mitigantes Propuestos

```js
{
  const riesgos = narrative.risks.slice(0, 3);
  riesgos.forEach((r, i) => {
    display(InsightCard({
      titulo: `${i + 1}. Mitigación`,
      descripcion: r.mitigacion,
      tipo: 'success'
    }));
  });
}
```

</div>

</div>

---

## 📋 Supuestos Críticos

<div class="note" style="background: #FFFBEB; border-left: 4px solid #F59E0B; padding: 1.5rem; border-radius: 8px; margin: 1rem 0;">

<strong>⚠️ Supuestos clave del análisis:</strong>
<ol>
<li><strong>Demanda:</strong> NSE C+ se mantiene estable en el área y representa capacidad de gasto en servicios de salud privada</li>
<li><strong>Competencia:</strong> Datos DENUE muestran oportunidad para servicios médicos especializados en la zona</li>
<li><strong>Perfil de consumidor:</strong> Población local con necesidades de salud privada y servicios profesionales de calidad</li>
</ol>

</div>

---

## 💼 Conclusión Ejecutiva

<div style="max-width: 960px; margin: 2rem auto;">

```js
display(VerdictBadge({veredicto: narrative.executive_summary.veredicto, size: "large"}));
```

</div>

### Síntesis del Análisis

El proyecto **Adán - Punto Novel** presenta una **oportunidad favorable** para el desarrollo de un centro médico integral con oficinas profesionales. El análisis geoestadístico revela vocación alta para servicios de salud especializados y demanda verificada del segmento NSE C+.

---

### 🟢 Fortalezas Identificadas

<div class="grid grid-cols-2">

<div class="card" style="border-left: 4px solid #10B981;">

**1. Alta Vocación para Servicios de Salud**

El área presenta un NSE C+ (índice 62.5) con componentes de bienes (85) y económico (72) sólidos, indicando capacidad de gasto en servicios de salud privada. El análisis de vocación confirma scores superiores para clínicas (6.20) y laboratorios (5.95).

**Implicación:** Existe demanda clara para servicios médicos especializados y consultorios profesionales de calidad.

</div>

<div class="card" style="border-left: 4px solid #10B981;">

**2. Conectividad Favorable**

El sitio cuenta con ubicación sobre vialidad principal con acceso regional. Las isócronas muestran eficiencia aceptable en radios de 10-15 minutos (53.4% a 10min, 67% a 15min), lo cual es adecuado para servicios de salud donde los pacientes viajan por necesidad.

**Implicación:** Buena accesibilidad para catchment regional de pacientes y profesionales de la salud.

</div>

</div>

---

### 🔴 Desafíos Críticos

<div class="grid grid-cols-2">

<div class="card" style="border-left: 4px solid #EF4444;">

**1. Retención de Especialistas Médicos**

Un centro médico depende de mantener especialistas de calidad. La zona puede tener competencia de hospitales públicos y clínicas establecidas para atraer profesionales.

**Mitigación Requerida:** Esquemas de renta flexible para consultorios, servicios de apoyo administrativo, equipamiento compartido de alta tecnología.

</div>

<div class="card" style="border-left: 4px solid #EF4444;">

**2. Regulación Sector Salud**

Los servicios de salud requieren cumplimiento regulatorio (COFEPRIS, permisos de operación, estándares de calidad) que pueden alargar tiempos de apertura.

**Mitigación Requerida:** Validación regulatoria temprana, asesoría legal especializada, diseño arquitectónico que cumpla normas de salud desde inicio.

</div>

</div>

---

### 🎯 Estrategia Recomendada

```js
display(InsightCard({
  titulo: "Desarrollo en Fases con Validación Temprana",
  descripcion: narrative.executive_summary.recomendacion_detalle,
  tipo: "info"
}));
```

**Enfoque Phased:**

1. **Fase 0 (Meses 0-3):** Planeación y Permisos
   - Validación regulatoria sector salud (COFEPRIS)
   - Contacto con especialistas médicos potenciales
   - Estudios de mercado de salud privada en la zona

2. **Fase 1 (Meses 3-12):** Construcción y Pre-leasing
   - Obra civil Fase 1 (clínica + consultorios)
   - Firmar contratos con anclas (clínica, laboratorio)
   - Pre-leasing de oficinas profesionales (target >60%)

3. **Fase 2 (Meses 12-18):** Apertura y Operación
   - Inauguración fase 1
   - Marketing regional enfocado en salud
   - Optimización operativa y ocupación

---

### 💰 Consideraciones Financieras

<div class="grid grid-cols-3">

```js
display(MetricCard({
  label: "ROI Estimado",
  value: narrative.executive_summary.roi_estimado.rango,
  subtitle: narrative.executive_summary.roi_estimado.horizonte,
  color: "blue",
  icon: "💰"
}));
```

```js
display(MetricCard({
  label: "Nivel de Confianza",
  value: narrative.executive_summary.roi_estimado.confianza,
  subtitle: "Sujeto a validación de campo",
  color: "yellow",
  icon: "⚠️"
}));
```

```js
display(MetricCard({
  label: "Población Alcanzable",
  value: `${Math.round(narrative.connectivity.isochrones[2].area_km2 * narrative.demographics.densidad_1km / 1000)}k`,
  subtitle: "En 15 minutos (auto)",
  color: "green",
  icon: "👥"
}));
```

</div>

**Nota crítica:** El ROI proyectado de 14-20% IRR asume:
- Validación regulatoria exitosa (COFEPRIS)
- Ocupación de consultorios >60% al mes 12
- Obtención de 2+ anclas de salud (clínica + laboratorio)
- CAPEX controlado en Fase 1 con pre-leasing validado

---

### ⚖️ Balance Riesgo-Oportunidad

<div class="card" style="background: linear-gradient(135deg, #667EEA 0%, #764BA2 100%); color: white; padding: 2rem; border-radius: 8px;">

**Veredicto: ${narrative.executive_summary.veredicto}**

Este proyecto tiene **alta probabilidad de éxito** debido a la vocación demostrada para servicios de salud y el perfil NSE C+ de la población. El veredicto GO refleja fundamentos sólidos.

**Recomendación:** Proceder con **Fase 0 de planeación y permisos** para asegurar viabilidad regulatoria. Los deliverables de esta fase determinarán la velocidad de ejecución.

**Criterios de avance a Fase 1:**
1. ✓ Factibilidad COFEPRIS confirmada
2. ✓ Diseño arquitectónico aprobado para uso de salud
3. ✓ Al menos 3 cartas de intención de especialistas médicos
4. ✓ Compromiso de ancla (clínica o laboratorio) con experiencia >5 años

Si estos 4 criterios se cumplen → **GO a Fase 1 inmediato**  
Si 2-3 se cumplen → **GO con ajustes menores**  
Si <2 se cumplen → **Revisar concepto o ubicación**

</div>

---

### 📋 Documentación Adicional

Para profundizar en cada aspecto del análisis, consulte las secciones especializadas del reporte:

- **[Ficha del Sitio](./ficha-sitio)** - Ubicación, coordenadas, contexto geográfico
- **[Demanda y NSE](./demanda-nse)** - Análisis detallado del perfil socioeconómico
- **[Accesibilidad](./accesibilidad)** - Isócronas HERE y análisis de conectividad
- **[Competencia](./competencia)** - Saturación DENUE y análisis de mercado
- **[Vocación](./vocacion)** - Scores de vocación y tenant mix propuesto
- **[Roadmap Completo](./vocacion)** - Plan de implementación por fases (ver sección final)

</div>

---

## 🔗 Navegación Rápida

<div class="grid grid-cols-3">
  
```js
html`<a href="./ficha-sitio" style="text-decoration: none;">
  <div class="card" style="text-align: center; padding: 1rem;">
    <div style="font-size: 2rem;">📍</div>
    <div style="font-weight: 600; margin-top: 0.5rem;">Ficha del Sitio</div>
  </div>
</a>`
```

```js
html`<a href="./demanda-nse" style="text-decoration: none;">
  <div class="card" style="text-align: center; padding: 1rem;">
    <div style="font-size: 2rem;">📊</div>
    <div style="font-weight: 600; margin-top: 0.5rem;">Demanda y NSE</div>
  </div>
</a>`
```

```js
html`<a href="./vocacion" style="text-decoration: none;">
  <div class="card" style="text-align: center; padding: 1rem;">
    <div style="font-size: 2rem;">🎯</div>
    <div style="font-weight: 600; margin-top: 0.5rem;">Vocación</div>
  </div>
</a>`
```

</div>
