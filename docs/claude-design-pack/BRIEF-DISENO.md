# Brief de diseño — ViajecitosCheck

## Producto

**ViajecitosCheck** es una web app de planificación de viajes con enfoque **emocional y práctico**. No es solo un checklist: ayuda a soñar destinos, organizar la salida, celebrar avances y guardar recuerdos.

**Tagline:** *Convierte tus sueños de viaje en experiencias reales.*

**Audiencia:** Personas en español (Latam/España) que planean viajes en pareja o solas, 25–45 años, sensibles al diseño premium y a la organización sin estrés.

**Persona demo (datos ficticios en la app):** Laura + Mateo, preparando **Kioto, Japón** (15–28 ago 2026).

---

## Personalidad de marca

| Atributo | Descripción |
|----------|-------------|
| Tono | Cálido, aspiracional, calmado — no corporativo frío |
| Sensación | Premium accesible, como app de bienestar + Notion + travel |
| Emoción | Anticipación del viaje, progreso visible, pequeñas celebraciones |
| Idioma UI | Español (tú), emojis moderados (✈️ 💛 🌍) |

---

## Dirección visual (OBLIGATORIA)

### Estilo: Glassmorphism moderno

- Fondos con **gradientes radiales suaves** (morado, azul, amarillo muy tenue)
- **Paneles glass**: fondo blanco/oscuro semi-transparente + `backdrop-blur`
- Bordes sutiles blancos/grises translúcidos
- Sombras suaves, elevación en hover
- **Border radius generoso:** 16–24px cards, pill en botones

### Paleta canónica (NO usar lilac/rosa legacy)

| Rol | Hex |
|-----|-----|
| Azul marca | `#3B82F6` |
| Morado marca | `#8B5CF6` |
| Amarillo acento | `#FFD60A` |
| Texto principal | `#0F172A` (light) / `#E2E8F0` (dark) |
| Texto secundario | `#64748B` / `#94A3B8` |
| Fondo base | `#F8FAFC` / `#020617` |
| CTA gradient | azul → morado → amarillo (135deg) |

### Tipografía

- **Poppins** (600–800): logo, H1–H3, títulos de cards
- **Inter** (400–600): cuerpo, labels, meta, botones
- Google Fonts

### ❌ Evitar

- Tema legacy lilac `#7C3AED` / pink `#DB2777` / cream `#FDF4FF`
- Corazones flotantes decorativos
- Gradient text en todos los títulos (solo hero si aplica)
- UI genérica “AI slop” sin personalidad
- Demasiada densidad — respirar con whitespace

---

## Shell global (todas las pantallas)

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER STICKY (glass)                                       │
│ Logo "ViajecitosCheck" | Nav (7 links) | Avatar "Laura" | ☀  │
├─────────────────────────────────────────────────────────────┤
│ BANNER DEMO (opcional, pill dashed azul)                    │
│ "Vista previa con datos de demostración…"                   │
├─────────────────────────────────────────────────────────────┤
│ CONTENIDO DE PÁGINA (max-width ~1200px)                     │
└─────────────────────────────────────────────────────────────┘
```

**Nav:** Inicio · Agenda · Mapa de sueños · Blog · Inspiración · Frases · Descubrir

---

## Pantallas a diseñar (7)

Prioridad alta (ya hay mockup PNG de referencia):

1. **Home** — hero cinematográfico 2 cols, stats, rituales, preview sueños
2. **Agenda** — progress top, checklist 4 cols, presupuesto, energía slider
3. **Mapa de sueños** — form + spotlight + grid destinos con fotos

Prioridad media (diseñar con misma shell):

4. **Blog** — reflexión antes/después + form + grid posts con fotos
5. **Inspiración** — artículo destacado hero + grid editorial
6. **Frases** — quote card grande + favoritas + grid
7. **Descubrir** — quiz 5 preguntas + result card con imagen destino

Ver detalle de contenido en `PANTALLAS-Y-CONTENIDO.md`.

---

## Componentes clave a sistematizar

| Componente | Descripción visual |
|------------|-------------------|
| Primary button | Gradient CTA, pill, sombra md, texto blanco |
| Secondary button | Glass, borde sutil, texto oscuro |
| Card / shell | Glass bg, radius 24px, border stroke, shadow md |
| Progress bar | Track gris claro, fill gradient CTA |
| Badge / pill | Glass soft, texto small bold |
| Input | Radius 16px, fondo semi-transparente, focus ring azul |
| Stat pill | Inline metrics en home/agenda/mapa |
| Dream card | Foto 4:3 + título + badges prioridad/estado |

---

## Referencias de layout

### Home hero
- Foto travel full-bleed derecha (templos/playa)
- Panel glass oscuro izquierda con texto blanco
- CTAs: gradient primary + pills secundarios

### Agenda
- Barra progreso **fuera** del shell, ancho container
- Checklist en grid 2×2 desktop
- Presupuesto con filas mes/año + summary

### Mapa de sueños
- Layout 2 cols: formulario izq (~380px) + panel derecho
- Spotlight card grande arriba derecha
- Filtros pill + grid 3 cols de dream cards

---

## Entregables esperados

- [ ] 7 mockups desktop **1440×900** (o similar)
- [ ] Variante **dark mode** al menos Home + Agenda
- [ ] 2 mockups mobile **390×844** (Home + Agenda)
- [ ] Paleta y tipografía documentadas en el entregable
- [ ] Coherencia con PNG en `mockups/`

---

## Mejoras deseadas vs mockups actuales

1. Más **jerarquía tipográfica** clara entre secciones
2. **Espaciado** más consistente (sistema 8px)
3. Header nav más legible en mobile (hamburger)
4. Estados hover/focus visibles en botones y cards
5. Iconografía coherente (opcional, line icons)
6. Empty states bonitos (cuando no hay sueños/posts)

---

## Contexto técnico (informativo)

- Stack: React + Vite + CSS tokens
- Backend futuro: Supabase (auth, DB, storage imágenes)
- No hace falta diseñar flujos de login en este paquete (Fase 2)
