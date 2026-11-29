# PROMPT PARA AGENTE — La Contra Tech web Next.js

Actúa como diseñador frontend senior y arquitecto Next.js. Trabaja EXCLUSIVAMENTE en este repositorio corporativo y preserva el trabajo previo.

## Objetivo
Construye una web comercial premium para La Contra Tech, C.A. que convierta visitantes en prospectos y muestre el futuro de sus productos.

## Stack obligatorio
- Next.js App Router + React + TypeScript estricto.
- Layout responsivo (móvil, tablet, escritorio), semántica HTML y accesibilidad.
- Mantén los SVG originales y animaciones CSS existentes como base.
- Componentiza la experiencia actual en `src/components/sections/` (Hero, Pendiente, UrbanAI, Abel, Desarrollo, Empresa, Contacto) y separa la lógica de demo en componentes React aislados.
- No copies imágenes, textos, marcas ni código de codapii.com; úsala sólo como referencia de nivel visual y estructura comercial.

## Diseño y narrativa
1. Hero inmersivo de La Contra Tech.
2. Pendiente como producto principal: visual de negocio con zonas, detección ilustrativa y pestañas zona restringida, merodeo, afluencia y caja. Todo rotulado "simulación". Enfatiza análisis local y exploración de pilotos.
3. UrbanAI: escena de intersección y futura analítica de movilidad, sin afirmar multas automáticas.
4. Abel: escena de motocicleta con GPS y sensores, claramente concepto en prototipado.
5. Desarrollo a medida: web, aplicaciones, APIs, integración, IA y automatización, infraestructura y redes; inspiración editorial de codapii.com, sin clonarla.
6. Empresa, modalidades de contratación, contacto y colaboración sin montos públicos de inversión.

## Requisitos de ingeniería
- Priorizar performance web: imágenes responsive, lazy-load bajo el pliegue, animación basada en transform/opacity, minimizar scripts.
- Respetar `prefers-reduced-motion`; las escenas deben ser comprensibles sin movimiento.
- El CTA de contacto debe dirigir a un canal confirmado. Mantener configurable el enlace para sustituirlo cuando exista WhatsApp corporativo.
- Metadatos SEO, OpenGraph, sitemap, robots, accesibilidad teclado, estado activo de pestañas, navegación de anclas.
- Seguridad: nada de exponer claves, endpoints privados ni cámaras, prohibido conectar directamente a Vision AI/Edge/Backend desde marketing; cualquier demo es contenido sintético.
- Titularidad: aviso de "© La Contra Tech, C.A." y "Propiedad intelectual de Gabriel Palmar". Sin alegar que una marca de agua impide la copia.
- Mantener explicaciones comerciales positivas y precisas; no inventar pruebas, clientes, certificaciones o madurez de producto.

## Entregables y aceptación
1. Auditoría de archivos actuales y plan breve de cambios.
2. Componentización sin cambios visuales inesperados.
3. Experiencias animadas por sección y microinteracciones.
4. Pruebas `npm run typecheck`, `npm run build`, Lighthouse/perfil de rendimiento cuando la herramienta esté disponible.
5. Revisión real en Chrome a anchos 375, 768, 1280 y 1440 px; pruebas de teclado y menú móvil.
6. Capturas de antes/después y resumen de archivos cambiados.

No modificar repositorios de Pendiente/Vision AI, UrbanAI ni Abel sin autorización separada.
