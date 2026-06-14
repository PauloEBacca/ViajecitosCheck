# Resumen del proyecto — ViajecitosCheck

> Extracto condensado de `analisis-proyecto-viajecitoscheck.md` para contexto de diseño.

## Qué es

Web app de **planificación emocional y práctica de viajes**: checklist, presupuesto, mapa de destinos soñados, blog personal, frases motivacionales, quiz de descubrimiento e inspiración editorial.

## Módulos funcionales

| Módulo | Función clave |
|--------|---------------|
| Home | Landing, progreso global, rituales, preview sueños, gamificación "Felicidad" |
| Agenda | Checklist 35 ítems, energía del viaje, presupuesto con ahorro |
| Mapa de sueños | CRUD destinos con foto, prioridad, estado |
| Blog | Diario con fotos, reflexión antes/después |
| Inspiración | Galería artículos (contenido curado) |
| Frases | Aleatorias + favoritos |
| Descubrir | Quiz → sugerencia destino |

## Evolución técnica

- **Origen:** 7 HTML estáticos + localStorage + auth simulada
- **Actual:** React 19 + Vite 8 + TypeScript + CSS design tokens
- **Próximo:** Supabase (auth, PostgreSQL, storage imágenes)

## Problema visual resuelto

Los HTML legacy tenían **dos temas mezclados**: lilac/rosa inline + design system azul/morado/amarillo externo. La app React **unifica** en la paleta azul/morado/amarillo con glassmorphism.

## Objetivo del mockup

Refinar la estética premium antes de implementar auth y datos reales. Las 3 referencias PNG (home, agenda, mapa) son baseline — mejorar jerarquía, spacing y responsive.

## Rutas de la app

```
/              Home
/agenda        Agenda del viaje
/mapa-suenos   Mapa de sueños
/blog          Blog de viajes
/inspiracion   Inspiración viajera
/frases        Frases inspiracionales
/descubre      Descubre tu viaje (quiz)
```

## Competencia / referencias de mood (no copiar)

- Notion (organización limpia)
- Headspace (calma premium)
- Airbnb (fotografía travel)
- Linear (glass moderno, no corporativo)
