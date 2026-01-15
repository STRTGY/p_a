---
title: Afinidad de Servicios
---

# Afinidad de Servicios de Salud

```js
import {processDENUEAgrupado} from "./data/loaders.js";
import {BaseMap, ParagonLayerPresets} from "./components/BaseMap.js";
import {MetricCard, InsightCard} from "./components/InsightCard.js";
import * as Plot from "npm:@observablehq/plot";

// Cargar datos
const narrative = await FileAttachment("./data/narrative.json").json();
const denue_json = await FileAttachment("./data/layers/09_adan_denue_completo.geojson").json();
const sitio = await FileAttachment("./data/layers/01_adan_sitio_terreno.geojson").json();
const buffers = await FileAttachment("./data/layers/02_adan_buffers_analisis.geojson").json();

const denue_procesado = processDENUEAgrupado(denue_json);

// Filtrar por categorías afines al concepto Centro Médico (SCIAN 62: Servicios de salud)
const clinicas = denue_json.features.filter(e => 
  e.properties.codigo_act?.startsWith('621') || 
  (e.properties.nombre_act?.toLowerCase().includes('clínica') || 
   e.properties.nombre_act?.toLowerCase().includes('consultorio') ||
   e.properties.nombre_act?.toLowerCase().includes('médico'))
);

const laboratorios = denue_json.features.filter(e => 
  e.properties.codigo_act?.startsWith('6215') ||
  e.properties.nombre_act?.toLowerCase().includes('laboratorio') ||
  e.properties.nombre_act?.toLowerCase().includes('análisis') ||
  e.properties.nombre_act?.toLowerCase().includes('diagnóstico')
);

const farmacias = denue_json.features.filter(e => 
  e.properties.codigo_act?.startsWith('464') ||
  e.properties.nombre_act?.toLowerCase().includes('farmacia') ||
  e.properties.nombre_act?.toLowerCase().includes('botica')
);

const area_1km = 3.14; // π * 1²

// Calcular densidades
const count_clinicas = clinicas.length;
const count_laboratorios = laboratorios.length;
const count_farmacias = farmacias.length;

const densidad_clinicas = count_clinicas / area_1km;
const densidad_laboratorios = count_laboratorios / area_1km;
const densidad_farmacias = count_farmacias / area_1km;

// Evaluar afinidad (white space = alta oportunidad)
const afinidad_clinicas = count_clinicas < 10 ? "Alta" : count_clinicas < 25 ? "Media" : "Baja";
const afinidad_laboratorios = count_laboratorios < 3 ? "Alta" : count_laboratorios < 8 ? "Media" : "Baja";
const afinidad_farmacias = count_farmacias < 5 ? "Alta" : count_farmacias < 15 ? "Media" : "Baja";
```

Análisis de giros afines al concepto de Centro Médico + Oficinas Profesionales: clínicas, laboratorios y servicios de salud.

---

## 🏥 Concepto Centro Médico Adán

<div class="card">
  <h2>Identidad del Proyecto</h2>
  <p>
    El Centro Médico Adán busca consolidarse como un <strong>hub integral de servicios de salud especializados</strong> con un enfoque en calidad y accesibilidad, combinando:
  </p>
  <ul>
    <li><strong>Clínicas y consultorios especializados</strong> de alto nivel</li>
    <li><strong>Laboratorios de diagnóstico</strong> con tecnología de punta</li>
    <li><strong>Farmacia y parafarmacia</strong> integradas</li>
    <li><strong>Oficinas profesionales</strong> para servicios complementarios</li>
  </ul>
</div>

---

## 📊 Servicios Afines Identificados

<div class="grid grid-cols-3">

```js
display(MetricCard({
  label: "Clínicas y Consultorios",
  value: count_clinicas,
  subtitle: `${densidad_clinicas.toFixed(1)}/km² - Oportunidad: ${afinidad_clinicas}`,
  color: afinidad_clinicas === "Alta" ? "green" : afinidad_clinicas === "Media" ? "yellow" : "red",
  icon: "🏥"
}));
```

```js
display(MetricCard({
  label: "Laboratorios Clínicos",
  value: count_laboratorios,
  subtitle: `${densidad_laboratorios.toFixed(1)}/km² - Oportunidad: ${afinidad_laboratorios}`,
  color: afinidad_laboratorios === "Alta" ? "green" : afinidad_laboratorios === "Media" ? "yellow" : "red",
  icon: "🔬"
}));
```

```js
display(MetricCard({
  label: "Farmacias",
  value: count_farmacias,
  subtitle: `${densidad_farmacias.toFixed(1)}/km² - Oportunidad: ${afinidad_farmacias}`,
  color: afinidad_farmacias === "Alta" ? "green" : afinidad_farmacias === "Media" ? "yellow" : "red",
  icon: "💊"
}));
```

</div>

<div class="note">
<strong>💡 Interpretación de Oportunidad:</strong><br>
• 🟢 <strong>Alta:</strong> Baja densidad de servicios - Demanda desatendida, alta oportunidad<br>
• 🟡 <strong>Media:</strong> Densidad moderada - Mercado competido, requiere diferenciación<br>
• 🔴 <strong>Baja:</strong> Alta densidad - Saturación, enfocar en especialidades únicas
</div>

---

## 🗺️ Mapa de Giros Afines

```js
{
  // Filtrar solo establecimientos de salud
  const salud_geojson = {
    type: "FeatureCollection",
    features: [...clinicas, ...laboratorios, ...farmacias]
  };
  
  const mapa = BaseMap({
    center: [sitio.features[0].geometry.coordinates[0], sitio.features[0].geometry.coordinates[1]],
    zoom: 13,
    height: 600,
    layers: [
      ParagonLayerPresets.denue(salud_geojson),
      ParagonLayerPresets.buffers(buffers),
      ParagonLayerPresets.sitio(sitio)
    ]
  });
  
  display(mapa);
}
```

<div class="note">
<strong>🏥 Categorías visualizadas:</strong> El mapa muestra únicamente establecimientos de servicios de salud (clínicas, laboratorios, farmacias). Haz clic en cualquier punto para ver detalles del establecimiento.
</div>

---

## 📈 Análisis de Afinidad por Categoría

```js
display(InsightCard({
  titulo: "Índice de Afinidad al Concepto Médico",
  descripcion: "Evaluación de qué tan bien se alinea cada categoría con el concepto de Centro Médico + Oficinas Profesionales, considerando vocación del área y oportunidad de mercado.",
  tipo: "info"
}));
```

```js
{
  // Calcular más categorías de salud
  const opticas = denue_json.features.filter(e => 
    e.properties.nombre_act?.toLowerCase().includes('óptica') ||
    e.properties.nombre_act?.toLowerCase().includes('lentes')
  ).length;
  
  const wellness = denue_json.features.filter(e => 
    e.properties.nombre_act?.toLowerCase().includes('spa') ||
    e.properties.nombre_act?.toLowerCase().includes('rehabilitación') ||
    e.properties.nombre_act?.toLowerCase().includes('fisioterapia')
  ).length;
  
  const categorias = [
    {
      categoria: "Clínicas y consultorios",
      afinidad_estrellas: "★★★★★",
      afinidad_num: 5,
      densidad: densidad_clinicas.toFixed(1),
      gap: count_clinicas < 10 ? "White space - Alta oportunidad" : count_clinicas < 25 ? "Mercado competido" : "Saturado",
      prioridad: "Alta"
    },
    {
      categoria: "Laboratorios clínicos",
      afinidad_estrellas: "★★★★★",
      afinidad_num: 5,
      densidad: densidad_laboratorios.toFixed(1),
      gap: count_laboratorios < 3 ? "White space - Alta oportunidad" : count_laboratorios < 8 ? "Existente - Diferenciación" : "Saturado",
      prioridad: "Alta"
    },
    {
      categoria: "Farmacias",
      afinidad_estrellas: "★★★★☆",
      afinidad_num: 4,
      densidad: densidad_farmacias.toFixed(1),
      gap: count_farmacias < 5 ? "White space - Oportunidad" : count_farmacias < 15 ? "Mercado moderado" : "Competido",
      prioridad: "Media-Alta"
    },
    {
      categoria: "Ópticas",
      afinidad_estrellas: "★★★★☆",
      afinidad_num: 4,
      densidad: (opticas / area_1km).toFixed(1),
      gap: opticas < 3 ? "White space - Oportunidad" : opticas < 10 ? "Mercado moderado" : "Competido",
      prioridad: "Media-Alta"
    },
    {
      categoria: "Wellness / Rehabilitación",
      afinidad_estrellas: "★★★☆☆",
      afinidad_num: 3,
      densidad: (wellness / area_1km).toFixed(1),
      gap: wellness < 3 ? "White space - Considerar" : wellness < 8 ? "Existente - Niche" : "Competido",
      prioridad: "Media"
    }
  ];
  
  const table = Inputs.table(categorias, {
    columns: ["categoria", "afinidad_estrellas", "densidad", "gap", "prioridad"],
    header: {
      categoria: "Categoría SCIAN",
      afinidad_estrellas: "Vocación Score",
      densidad: "Densidad Actual (/km²)",
      gap: "Gap/Oportunidad",
      prioridad: "Prioridad"
    },
    width: {
      categoria: 200,
      afinidad_estrellas: 150,
      densidad: 150,
      gap: 250,
      prioridad: 100
    }
  });
  
  display(table);
}
```

```js
{
  // Gráfico de barras horizontal de vocación
  const categorias = [
    {nombre: "Clínicas y consultorios", score: 5},
    {nombre: "Laboratorios clínicos", score: 5},
    {nombre: "Farmacias", score: 4},
    {nombre: "Ópticas", score: 4},
    {nombre: "Wellness / Rehabilitación", score: 3}
  ];
  
  const chart = Plot.plot({
    marginLeft: 220,
    height: 250,
    x: {domain: [0, 5], label: "Score de Afinidad →"},
    marks: [
      Plot.barX(categorias, {
        y: "nombre",
        x: "score",
        fill: d => d.score >= 5 ? "#10B981" : d.score >= 4 ? "#3B82F6" : "#F59E0B",
        sort: {y: "-x"}
      }),
      Plot.text(categorias, {
        y: "nombre",
        x: "score",
        text: d => "★".repeat(d.score),
        dx: 10,
        fill: "#1F2937"
      })
    ]
  });
  
  display(chart);
}
```

---

## 🎯 Tenant Mix Sugerido

<div class="grid grid-cols-2">
  <div class="card">
    <h3>Ancla Principal (40-50%)</h3>
    <ul>
      <li><strong>Clínica de especialidades:</strong> Consultorios médicos especializados</li>
      <li><strong>Laboratorio clínico:</strong> Diagnóstico y análisis de calidad</li>
    </ul>
  </div>
  <div class="card">
    <h3>Servicios Complementarios (25-35%)</h3>
    <ul>
      <li>Farmacia con parafarmacia</li>
      <li>Óptica con consultorio</li>
      <li>Centro de rehabilitación / fisioterapia</li>
    </ul>
  </div>
  <div class="card">
    <h3>Oficinas Profesionales (15-20%)</h3>
    <ul>
      <li>Consultorios modulares en renta</li>
      <li>Oficinas para especialistas</li>
      <li>Espacios administrativos</li>
    </ul>
  </div>
  <div class="card">
    <h3>Amenidades (5-10%)</h3>
    <ul>
      <li>Cafetería / área de espera</li>
      <li>Estacionamiento accesible</li>
      <li>Sala de usos múltiples</li>
    </ul>
  </div>
</div>

---

## 💡 Recomendaciones Estratégicas

<div class="card">
  <h3>Diferenciadores Clave</h3>
  <ol>
    <li><strong>Integración de servicios:</strong> Modelo de "one-stop" para necesidades de salud (consulta + lab + farmacia).</li>
    <li><strong>Calidad premium:</strong> Equipamiento de última generación y tiempos de espera reducidos vs sector público.</li>
    <li><strong>Accesibilidad:</strong> Diseño arquitectónico enfocado en movilidad reducida y adultos mayores.</li>
    <li><strong>Modelo de renta flexible:</strong> Atraer especialistas con esquemas de renta por hora, día o mes.</li>
  </ol>
</div>

---

<div class="tip">
  <strong>Siguiente paso:</strong> Revisar la <a href="./vocacion">vocación detallada</a> y el análisis de servicios ancla para el concepto médico.
</div>

