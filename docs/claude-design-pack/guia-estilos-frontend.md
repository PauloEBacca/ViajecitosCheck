# Guía de estilos — ViajecitosCheck

> Referencia oficial del design system CSS de la app React (`apps/web`).  
> Mantener sincronizada con `apps/web/src/styles/tokens.css`.

---

## 1. Filosofía

ViajecitosCheck usa **CSS puro con design tokens**, sin Tailwind ni CSS-in-JS. La estética es **glassmorphism premium**: superficies translúcidas, gradientes azul → morado → amarillo, tipografía Inter + Poppins.

Principios:

1. **Tokens primero** — ningún color/spacing nuevo fuera de `tokens.css`
2. **Capas explícitas** — cascada predecible con `@layer`
3. **Componentes semánticos** — clases con propósito (`.site-header`, no `.box-blue`)
4. **Accesibilidad** — `:focus-visible`, `prefers-reduced-motion`
5. **Tema oscuro** — solo tokens en `html[data-theme="dark"]`, no duplicar reglas

---

## 2. Arquitectura de archivos

```
apps/web/src/styles/
├── global.css       ← ÚNICO import en main.tsx
├── tokens.css       ← Design tokens (:root + dark)
├── base.css         ← Reset + HTML elements
├── components.css   ← Header, botones, cards, forms
├── pages.css        ← Layouts por ruta (.page-*)
├── features.css     ← Bloques de dominio (agenda, mapa, blog…)
└── utilities.css    ← Helpers (.u-*, .is-*)
```

### Orden de capas (`global.css`)

| Capa | Prioridad | Contenido |
|------|-----------|-----------|
| `tokens` | Más baja | Variables CSS |
| `base` | ↑ | `body`, `h1`, `input`… |
| `components` | ↑ | `.btn`, `.card`, `.site-header` |
| `pages` | ↑ | `.page-home .hero-section` |
| `features` | ↑ | `.checklist-grid`, `.dream-grid` |
| `utilities` | Más alta | `.is-hidden`, `.u-text-muted` |

---

## 3. Paleta de marca

| Token | Valor | Uso |
|-------|-------|-----|
| `--vc-brand-blue` | `#3b82f6` | Acento, focus, links activos |
| `--vc-brand-purple` | `#8b5cf6` | Gradientes |
| `--vc-brand-yellow` | `#ffd60a` | CTA gradient (tercer stop) |
| `--color-text` | `#0f172a` / dark `#e2e8f0` | Texto principal |
| `--color-muted` | `#64748b` / dark `#94a3b8` | Texto secundario |
| `--gradient-cta` | blue → purple → yellow | Botones primarios |
| `--gradient-bg` | radiales + surface | Fondo de página |

### Superficies glass

| Token | Uso |
|-------|-----|
| `--glass-bg` | Cards, panels |
| `--glass-bg-soft` | Header, pills |
| `--glass-stroke` | Bordes glass |
| `--glass-blur` | `backdrop-filter` |

---

## 4. Tipografía

| Rol | Fuente | Token tamaño |
|-----|--------|--------------|
| Cuerpo | Inter | `--text-base` (1rem) |
| Títulos | Poppins | `--text-xl`, `--text-2xl` |
| Hero home | Poppins | `--text-hero` (en pages.css) |
| Labels / meta | Inter | `--text-xs`, `--text-sm` |

**Regla:** Poppins solo en `h1–h6` y `.site-logo`. Todo lo demás Inter.

---

## 5. Espaciado

Escala basada en rem (4px grid aproximado):

| Token | Valor | Uso típico |
|-------|-------|------------|
| `--space-1` | 0.5rem | Gaps mínimos |
| `--space-2` | 0.75rem | Entre pills |
| `--space-3` | 1rem | Padding interno cards |
| `--space-4` | 1.5rem | Grids, secciones |
| `--space-5` | 2rem | Entre landing sections |
| `--space-6` | 2.75rem | — |
| `--space-7` | 4rem | — |

Contenedor: `--container` = `min(1200px, calc(100% - 2rem))`

---

## 6. Radio y elevación

| Token | Valor |
|-------|-------|
| `--radius-sm` | 16px — inputs |
| `--radius-md` | 20px — cards secundarias |
| `--radius-lg` | 24px — `.shell`, `.card` |
| `--radius-pill` | 999px — botones, nav |
| `--shadow-sm/md/lg` | Elevación progresiva |
| `--shadow-focus` | Anillo focus en inputs |

---

## 7. Motion

| Token | Valor | Uso |
|-------|-------|-----|
| `--motion-fast` | 180ms ease | Hover botones |
| `--motion-base` | 260ms cubic-bezier | Cards, transforms |
| `--motion-slow` | 400ms | Animaciones grandes |

Respetar `prefers-reduced-motion: reduce` (definido en `base.css`).

---

## 8. Tema oscuro

Activación: `html[data-theme="dark"]` vía hook `useTheme`.

```tsx
document.documentElement.setAttribute('data-theme', 'dark')
```

Storage key: `viajecitos-theme`

**Solo modificar tokens** en el bloque dark de `tokens.css`. No añadir reglas `html[data-theme="dark"] .card` salvo excepción documentada.

---

## 9. Componentes principales

### Layout

| Clase | Descripción |
|-------|-------------|
| `.site-header` | Nav sticky, glass |
| `.shell` | Contenedor principal de página |
| `.card` | Wrapper home (landing) |
| `.landing-section` | Sección dentro del home |
| `.form-block` | Panel lateral de formularios |

### Botones

| Clase | Variante |
|-------|----------|
| `.btn` | Secundario glass |
| `.btn.primary` | Gradient CTA |
| `.auth-btn` | Header auth |
| `.auth-btn.primary` | Login destacado |
| `.hero-main-cta` | CTA hero |
| `.submit-btn` | Enviar formularios |
| `.filter-btn.is-active` | Filtro activo (mapa, inspiración) |

### Cards

| Clase | Contexto |
|-------|----------|
| `.action-card` / `.explore-card` | Home categorías |
| `.mini-card` | Rituales home |
| `.dream-card` | Mapa de sueños |
| `.post-card` | Blog |
| `.article-card` | Inspiración |
| `.quote-card` | Frases |
| `.quiz-card` / `.result-card` | Descubrir |

### Formularios

| Clase | Uso |
|-------|-----|
| `.field` | Wrapper label + input |
| `.field-grid` | Grid 2 cols en formularios |
| `.list` | Checklist agenda |
| `.mini-input` / `.mini-textarea` | Inputs compactos home |

---

## 10. Páginas (modificadores `.page-*`)

Aplicar en `<main>` o wrapper raíz de cada ruta:

| Clase | Ruta | Particularidades |
|-------|------|------------------|
| `.page-home` | `/` | Hero cinematográfico 2 cols |
| `.page-agenda` | `/agenda` | Checklist grid, presupuesto |
| `.page-mapa` | `/mapa-suenos` | `.app-layout`, `.dream-grid` |
| `.page-blog` | `/blog` | `.blog-layout` |
| `.page-inspiracion` | `/inspiracion` | `.article-grid` |
| `.page-frases` | `/frases` | `.quote-card` centrada |
| `.page-descubre` | `/descubrir` | Quiz + `.result-card` |

---

## 11. Utilidades

| Clase | Efecto |
|-------|--------|
| `.is-hidden` | `display: none` |
| `.u-sr-only` | Solo lectores de pantalla |
| `.u-container` | Ancho `--container` centrado |
| `.u-stack-sm/md` | Flex column con gap |
| `.u-cluster` | Flex wrap alineado |
| `.u-text-muted` | Color `--color-muted` |
| `.u-max-prose` | max-width 70ch |

Prefijo **`u-`** = utilidad genérica. Prefijo **`is-`** = estado.

---

## 12. Cómo añadir estilos nuevos

### Nuevo color o spacing

1. Añadir token en `tokens.css` (`:root` + dark si aplica)
2. Documentar en esta guía (tabla correspondiente)
3. Usar el token en component/feature

### Nuevo componente reutilizable

1. Añadir en `components.css`
2. Usar tokens existentes
3. Hover/focus siguiendo patrones de `.btn` o `.card`

### Estilo específico de una pantalla

1. Modificador en `pages.css`: `.page-xxx .elemento`
2. Si es bloque grande (formulario agenda), `features.css`

### ❌ Evitar

- Hex/rgba sueltos en components/features
- `!important` (excepto legacy block en components.css)
- IDs para estilos (`#btnSave`)
- Inline styles en React salvo valores dinámicos (progress width)

---

## 13. React — buenas prácticas

```tsx
// ✅ Clases del design system
<main className="shell page-agenda">

// ✅ Estado con is-
<div className={filter === key ? 'filter-btn is-active' : 'filter-btn'}>

// ✅ Progreso dinámico (único caso válido de inline)
<div className="progress-fill" style={{ width: `${pct}%` }} />

// ❌ Estilos ad hoc
<div style={{ background: '#3b82f6', padding: 20 }}>
```

---

## 14. Referencia rápida de tokens

Copiar desde `apps/web/src/styles/tokens.css`. Los más usados:

```css
var(--color-text)
var(--color-muted)
var(--color-blue)
var(--gradient-cta)
var(--glass-bg)
var(--glass-stroke)
var(--radius-md)
var(--radius-pill)
var(--shadow-md)
var(--space-4)
var(--container)
var(--motion-base)
```

---

## 15. Roadmap CSS

- [ ] Eliminar bloque `LEGACY OVERRIDES` en `components.css` (post-migración HTML)
- [ ] Extraer componentes React + CSS modules opcionales si crece complejidad
- [ ] Storybook o página `/design-system` interna (opcional)
- [ ] Auditar contraste WCAG en dark mode

---

*Última actualización: Fase 1 · Ver también [`plan-01-migracion-vite-supabase.md`](plan-01-migracion-vite-supabase.md)*
