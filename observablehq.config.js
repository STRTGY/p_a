// See https://observablehq.com/framework/config for documentation.
export default {
  title: "Paragon | Adan",
  base: process.env.BASE_PATH || "/",
  pages: [
    {name: "Inicio", path: "/index"},
    {name: "Resumen Ejecutivo", path: "/resumen-ejecutivo"},
    {
      name: "Análisis del Sitio",
      pages: [
        {name: "Ficha del Sitio", path: "/ficha-sitio"},
        {name: "Demanda y NSE", path: "/demanda-nse"},
        {name: "Accesibilidad", path: "/accesibilidad"}
      ]
    },
    {
      name: "Análisis de Mercado",
      pages: [
        {name: "Competencia", path: "/competencia"},
        {name: "Vocación y Tenant Mix", path: "/vocacion"},
        {name: "Afinidad Temática", path: "/afinidad-tematica"},
        {name: "Restaurante Ancla", path: "/restaurante-ancla"}
      ]
    },
    {name: "Benchmark", path: "/benchmark"},
    {name: "Anexos y Descargas", path: "/anexos"}
  ],
  head: '<link rel="icon" href="observable.png" type="image/png" sizes="32x32">',
  root: "src",
  theme: "light",
  header: "<div style='display: flex; align-items: center; gap: 0.5rem; height: 2.2rem; margin: -1.5rem -2rem; padding: 0 2rem; border-bottom: solid 1px var(--theme-foreground-faintest); font: 500 16px var(--sans-serif);'><span style='display: flex; flex-grow: 1; align-items: baseline; gap: 0.5rem; min-width: 0;'><a href='/' style='display: flex; align-items: center;'><span>Paragon | Adan</span></a></span></div>",
  footer: "Análisis geoestadístico generado por STRTGY AI Geointelligence.",
  toc: true,
};
