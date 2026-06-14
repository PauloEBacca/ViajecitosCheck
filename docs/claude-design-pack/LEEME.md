# Paquete para Claude Design — ViajecitosCheck

Este ZIP contiene todo lo necesario para generar **mockups de alta fidelidad** del producto.

## Cómo usarlo con Claude Design

1. Sube este ZIP completo o los archivos de la carpeta.
2. Empieza con **`BRIEF-DISENO.md`** (objetivo, tono, restricciones).
3. Adjunta las **3 referencias visuales** en `mockups/` como baseline.
4. Pide mockups de **1440px desktop** + **390px mobile** para las 7 pantallas listadas en `PANTALLAS-Y-CONTENIDO.md`.
5. Pide **modo claro y oscuro** usando `TOKENS-DISENO.md`.

## Contenido del paquete

| Archivo | Descripción |
|---------|-------------|
| `BRIEF-DISENO.md` | Brief creativo + prompt sugerido |
| `PANTALLAS-Y-CONTENIDO.md` | Inventario de pantallas con copy y datos demo |
| `TOKENS-DISENO.md` | Paleta, tipografía, spacing (design tokens) |
| `guia-estilos-frontend.md` | Guía técnica CSS del equipo |
| `analisis-proyecto-resumen.md` | Contexto del producto |
| `mockups/*.png` | Referencias generadas previamente (home, agenda, mapa) |
| `tokens.css` | Tokens CSS fuente (para precisión de color) |

## Qué pedirle a Claude Design (prompt sugerido)

```
Diseña mockups UI de ViajecitosCheck siguiendo BRIEF-DISENO.md y TOKENS-DISENO.md.
Estilo: glassmorphism premium, azul #3B82F6 + morado #8B5CF6 + amarillo #FFD60A.
Tipografías: Inter (cuerpo) + Poppins (títulos).
Entrega: 7 pantallas desktop 1440px, coherencia con mockups/ existentes.
Narrativa demo: pareja (Laura + Mateo) planea viaje a Kioto ago 2026.
Incluir header sticky, banner demo sutil, y componentes glass con blur.
No uses el tema lilac/rosa legacy — solo la paleta azul/morado/amarillo.
```

## Estado del proyecto (jun 2026)

- App React + Vite en desarrollo (`apps/web`)
- Datos demo en frontend; Supabase para auth/datos en fase siguiente
- Objetivo del mockup: **refinar estética** antes de Fase 2 (auth)
