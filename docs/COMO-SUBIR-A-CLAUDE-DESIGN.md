# Cómo subir a Claude Design

El ZIP anterior falló porque **solo contenía `.md`** en subcarpetas. Claude Design no importa markdown dentro de un ZIP.

## Opción A — Recomendada (2 archivos)

### 1. Sube el ZIP HTML (referencias visuales + brief)

**Archivo:** `viajecitoscheck-claude-design-import.zip`

Contiene (estructura válida):
```
index.html          ← obligatorio para import ZIP
styles.css
DESIGN.md
images/
  mockup-home-viajecitoscheck.png
  mockup-agenda-viajecitoscheck.png
  mockup-mapa-suenos-viajecitoscheck.png
```

### 2. Sube DESIGN.md por separado

**Archivo:** `docs/DESIGN.md` (también dentro del ZIP)

En Claude Design → **Create new design system** → **Add assets** → arrastra `DESIGN.md`.

Luego en el chat:
```
Create a design system from this DESIGN.md and the reference mockups in the uploaded zip.
Design all 7 screens for ViajecitosCheck (desktop 1440px, dark mode Home+Agenda, mobile Home+Agenda).
```

---

## Opción B — Solo imágenes (drag & drop)

Si el ZIP sigue fallando, sube **las 3 PNG** sueltas desde `docs/mockups/` y pega el contenido de `DESIGN.md` en el chat.

---

## Opción C — Solo prompt + imágenes

Adjunta las 3 mockups y pega este prompt:

```
Diseña ViajecitosCheck: app de planificación de viajes en español.
Estilo glassmorphism premium. Colores: #3B82F6, #8B5CF6, #FFD60A.
Fuentes Inter + Poppins. 7 pantallas: Home, Agenda, Mapa de sueños, Blog, Inspiración, Frases, Descubrir.
Demo: Laura y Mateo planean Kioto ago 2026. Checklist 49%, presupuesto €4200.
NO usar tema lilac/rosa. Mejorar jerarquía y spacing vs mockups adjuntos.
Desktop 1440px + dark mode Home/Agenda + mobile Home/Agenda.
```

---

## Por qué falló el ZIP anterior

| Problema | Solución |
|----------|----------|
| Solo archivos `.md` | Claude Design ZIP requiere `index.html` |
| Carpeta anidada `claude-design-pack/` | Nuevo ZIP tiene `index.html` en raíz |
| Markdown no es importable en ZIP | `DESIGN.md` se sube aparte como asset |

---

## Archivos en este repo

| Archivo | Uso |
|---------|-----|
| `viajecitoscheck-claude-design-import.zip` | Import ZIP válido |
| `DESIGN.md` | Design system para Claude Design |
| `claude-design-import/index.html` | Brief visual (fuente del ZIP) |
| `claude-design-pack/` | Docs markdown de referencia (no importables en ZIP) |
