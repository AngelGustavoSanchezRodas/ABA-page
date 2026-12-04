# Estándares de Arquitectura y Diseño — Triple A Estudio

## Stack y Estructura
- Framework: Next.js (App Router) + TypeScript estricto.
- Estilos: Tailwind CSS.
- Organización: Mantener la arquitectura por features (`features/landing`, `features/layout`) y componentes base en `shared/components`.

## Reglas Anti-IA (Prohibiciones Estrictas de UI)
1. **NO uses múltiples colores en un mismo título (`<h1>`, `<h2>`)**: Los encabezados deben ser monocromáticos. Nunca apliques gradientes de texto ni resaltes 2 o 3 palabras con colores distintos.
2. **NO uses glassmorphism decorativo**: Evita `backdrop-blur` con brillos neón y sombras difusas de colores. Usa superficies sólidas con contraste limpio y bordes sutiles de `1px`.
3. **NO abuses del centrado**: Prioriza layouts asimétricos (2 columnas en Hero, grillas tipo Bento con proporciones variadas) y alineación de texto a la izquierda para bloques de lectura.
4. **NO uses badges tipo píldora innecesarios encima de cada título**: Usa etiquetas tipográficas simples en mayúsculas (`text-xs uppercase tracking-widest text-zinc-400`) sin bordes redondeados de colores.
5. **NO ocultes contenido con animaciones bloqueantes**: Si usas animaciones de scroll, el contenido debe ser legible sin depender de que el usuario haga scroll lento.

## Sistema Visual
- **Paleta**: Fondo principal neutro profundo (`#09090B` o `#FAFAFA` en modo claro), tarjetas en `#121215` con borde `#27272A`. Un único color de acento para el CTA principal.
- **Tipografía**: Títulos con `tracking-tight`, interlineado ajustado (`leading-[1.1]`) y alto contraste. Párrafos con ancho máximo de `60ch` para lectura cómoda.
- **Copywriting**: Tono directo, técnico y comercial, enfocado en resultados de negocio (reducción de tiempos, control operativo, escalabilidad). Evita frases genéricas o emojis en botones.

## Flujo del Agente
- Antes de modificar `HeroSection.tsx`, `ServicesSection.tsx` o `BenefitsSection.tsx`, presenta brevemente la estructura de columnas y jerarquía visual que vas a aplicar.
- Reutiliza `TripleALogo.tsx` y mantén consistencia en los espaciados verticales (`py-24` entre secciones).