# Tokens de diseño — ViajecitosCheck

Referencia visual para diseñadores. Fuente técnica: `tokens.css`.

---

## Colores de marca

| Nombre | Hex | RGB | Uso |
|--------|-----|-----|-----|
| Brand Blue | `#3B82F6` | 59, 130, 246 | Links, focus, acentos |
| Brand Purple | `#8B5CF6` | 139, 92, 246 | Gradientes |
| Brand Yellow | `#FFD60A` | 255, 214, 10 | Tercer stop CTA |

---

## Modo claro

| Token | Valor |
|-------|-------|
| Texto principal | `#0F172A` |
| Texto secundario | `#64748B` |
| Fondo página | `#F8FAFC` |
| Superficie card | `#FFFFFF` |
| Superficie secundaria | `#EEF2FF` |
| Borde glass | `rgba(255,255,255,0.34)` |
| Glass background | `rgba(255,255,255,0.56)` |
| Glass soft (header) | `rgba(255,255,255,0.42)` |
| Danger | `#B91C1C` |
| Success | `#15803D` |

---

## Modo oscuro

| Token | Valor |
|-------|-------|
| Texto principal | `#E2E8F0` |
| Texto secundario | `#94A3B8` |
| Fondo página | `#020617` |
| Superficie card | `#0F172A` |
| Superficie secundaria | `#111827` |
| Glass background | `rgba(15,23,42,0.60)` |
| Glass soft | `rgba(15,23,42,0.45)` |

---

## Gradientes

### Fondo de página (`gradient-bg`)
Tres radiales suaves (morado arriba-izq, azul arriba-der, amarillo abajo-centro) sobre color base.

### CTA botón primario (`gradient-cta`)
```
135deg: #3B82F6 → #8B5CF6 → #FFD60A
```

### Panel hero / cards especiales (`gradient-main`)
```
135deg: blue 32% → purple 28% → yellow 24% (opacidades)
```

---

## Tipografía

| Rol | Familia | Pesos |
|-----|---------|-------|
| Display / títulos | Poppins | 600, 700, 800 |
| Body / UI | Inter | 400, 500, 600, 700 |

### Escala (desktop aprox.)

| Token | Tamaño |
|-------|--------|
| xs | 0.82rem (~13px) |
| sm | 0.88rem (~14px) |
| base | 1rem (16px) |
| lg | 1.04–1.24rem |
| xl | 1.5–2.3rem |
| 2xl | 2.1–3.8rem |
| hero | 1.85–2.95rem |

**Line height:** 1.6 cuerpo, 1.3 títulos  
**Letter spacing títulos:** -0.015em a -0.02em

---

## Espaciado (escala)

| Token | Valor |
|-------|-------|
| space-1 | 8px (0.5rem) |
| space-2 | 12px |
| space-3 | 16px |
| space-4 | 24px |
| space-5 | 32px |
| space-6 | 44px |
| space-7 | 64px |

**Container max:** 1200px con 1rem padding lateral.

---

## Border radius

| Token | Valor |
|-------|-------|
| sm | 16px |
| md | 20px |
| lg | 24px |
| pill | 999px |

---

## Sombras (modo claro)

| Token | Valor aprox. |
|-------|--------------|
| sm | `0 10px 26px rgba(15,23,42,0.10)` |
| md | `0 16px 44px rgba(15,23,42,0.14)` |
| lg | `0 26px 58px rgba(15,23,42,0.18)` |
| focus ring | `0 0 0 3px rgba(59,130,246,0.22)` |

Dark mode: sombras más profundas, opacidad ~0.55–0.72.

---

## Glassmorphism

- **Blur:** 18px backdrop-filter
- **Stroke:** borde 1px blanco/gris translúcido
- Combinar con sombra md para elevación

---

## Motion

| Token | Duración |
|-------|----------|
| fast | 180ms ease |
| base | 260ms cubic-bezier(0.22, 1, 0.36, 1) |
| slow | 400ms (misma curva) |

Respetar `prefers-reduced-motion` en implementación.

---

## Z-index

| Capa | Valor |
|------|-------|
| Header | 120 |
| Modal | 200 |
| Toast | 300 |
