# Plan 01 — Migración a Vite + Supabase

> **Primer plan de trabajo oficial** para ViajecitosCheck.  
> Documento base: [`analisis-proyecto-viajecitoscheck.md`](analisis-proyecto-viajecitoscheck.md)

---

## 1. Objetivo

Migrar el prototipo HTML estático a una **aplicación full-stack moderna** con:

- **Frontend:** Vite + React + TypeScript + React Router
- **Backend / BaaS:** Supabase (Auth, PostgreSQL, Storage, RLS)
- **Estética:** design system unificado (azul `#3b82f6`, morado `#8b5cf6`, amarillo `#ffd60a`, glassmorphism)
- **Buenas prácticas:** componentes reutilizables, tipos, variables de entorno, CI básico

---

## 2. ¿Recomendamos Supabase?

**Sí, de forma contundente** para este proyecto. Motivos:

| Necesidad del producto | Solución Supabase | Alternativa manual |
|------------------------|-------------------|-------------------|
| Auth (email, OAuth futuro) | Supabase Auth | Passport + JWT + refresh tokens |
| Perfil de usuario | Tabla `profiles` + trigger on signup | API propia |
| Checklist, presupuesto, rituales | PostgreSQL + RLS por `user_id` | Express + Postgres |
| Fotos (sueños, blog, avatar) | Storage buckets + URLs firmadas | S3 + CDN + upload API |
| Sync multi-dispositivo | Realtime opcional | WebSockets custom |
| Tiempo al MVP | Días | Semanas |

### Qué NO delegaríamos a Supabase (al inicio)

- **Quiz y frases:** pueden ser JSON estático en el front o tablas seed en DB (contenido editorial)
- **Artículos de inspiración:** seed en DB o MDX en el repo; no requiere CMS al MVP
- **Lógica de scoring del quiz:** permanece en el cliente

### Arquitectura objetivo

```
┌─────────────────────────────────────────────────────────┐
│  Cliente (Vite + React)                                 │
│  ├── Design system (CSS modules o Tailwind + tokens)    │
│  ├── @supabase/supabase-js                              │
│  └── React Router (SPA)                                 │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTPS
┌──────────────────────────▼──────────────────────────────┐
│  Supabase                                               │
│  ├── Auth (email/password + magic link opcional)        │
│  ├── PostgreSQL + Row Level Security                    │
│  ├── Storage (avatars, dream-images, blog-images)       │
│  └── Edge Functions (solo si hace falta: emails, cron)  │
└─────────────────────────────────────────────────────────┘
```

**Backend Node propio con Vite:** solo si más adelante necesitamos lógica que Supabase Edge Functions no cubra (integraciones de pago, scraping, etc.). Para el MVP **no hace falta un servidor Express separado**; Supabase es el backend.

Si se desea monorepo “front + back”:

```
viajecitoscheck/
├── apps/
│   └── web/          ← Vite + React (única app al inicio)
├── packages/
│   └── shared/       ← tipos TS compartidos (opcional fase 2)
├── supabase/
│   ├── migrations/
│   └── seed.sql
└── docs/
```

---

## 3. Esquema Supabase propuesto (MVP)

### 3.1 Auth y perfiles

```sql
-- profiles (1:1 con auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users read own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Users insert own profile"
  on public.profiles for insert with check (auth.uid() = id);
```

Trigger `on_auth_user_created` → insert en `profiles`.

### 3.2 Mapa de sueños

```sql
create type dream_priority as enum ('alta', 'media', 'baja');
create type dream_status as enum ('sueno', 'en_proceso', 'logrado');
create type dream_mood as enum ('relax', 'aventura', 'social', 'desconexion');

create table public.dreams (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  place text not null check (char_length(place) <= 120),
  priority dream_priority not null default 'media',
  status dream_status not null default 'sueno',
  mood dream_mood not null default 'relax',
  note text check (char_length(note) <= 1000),
  image_path text not null,
  created_at timestamptz default now()
);

-- RLS: user_id = auth.uid() en SELECT/INSERT/UPDATE/DELETE
```

**Storage bucket:** `dream-images` — path `{user_id}/{dream_id}.webp`

### 3.3 Agenda

```sql
create table public.checklist_items (
  user_id uuid references auth.users(id) on delete cascade,
  item_id text not null,
  checked boolean not null default false,
  primary key (user_id, item_id)
);

create table public.trip_energy (
  user_id uuid primary key references auth.users(id) on delete cascade,
  value smallint not null default 50 check (value between 0 and 100)
);

create table public.trip_budgets (
  user_id uuid primary key references auth.users(id) on delete cascade,
  total numeric default 0,
  reserve numeric default 0,
  rows jsonb default '[]'::jsonb
);
```

Los `item_id` pueden ser los mismos del HTML (`d1`, `b1`, …) para facilitar migración.

### 3.4 Blog

```sql
create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  destination text,
  trip_date date,
  body text,
  created_at timestamptz default now()
);

create table public.blog_post_images (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.blog_posts(id) on delete cascade,
  storage_path text not null,
  sort_order int default 0
);

create table public.blog_reflections (
  user_id uuid primary key references auth.users(id) on delete cascade,
  before_text text,
  after_text text,
  updated_at timestamptz default now()
);
```

### 3.5 Rituales del home

```sql
create table public.home_countdowns (
  user_id uuid primary key references auth.users(id) on delete cascade,
  trip_date date
);

create table public.future_self_messages (
  user_id uuid primary key references auth.users(id) on delete cascade,
  message text,
  reveal_at timestamptz
);

create table public.travel_moments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  text text not null,
  created_at timestamptz default now()
);

create table public.travel_retos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  text text not null,
  done boolean default false,
  sort_order int default 0
);

create table public.happiness_stats (
  user_id uuid primary key references auth.users(id) on delete cascade,
  count int default 0,
  streak_days date[] default '{}'
);
```

### 3.6 Contenido editorial (opcional fase 1)

```sql
create table public.quotes (
  id serial primary key,
  text text not null,
  author text
);

create table public.user_favorite_quotes (
  user_id uuid references auth.users(id) on delete cascade,
  quote_id int references public.quotes(id) on delete cascade,
  primary key (user_id, quote_id)
);
```

---

## 4. Stack frontend recomendado

| Herramienta | Motivo |
|-------------|--------|
| **Vite 6** | Dev server rápido, HMR, build optimizado |
| **React 19 + TS** | Componentes, ecosistema maduro |
| **React Router 7** | Rutas equivalentes a las 7 páginas actuales |
| **@supabase/supabase-js** | Cliente oficial |
| **TanStack Query** | Cache, loading/error states para datos Supabase |
| **Zod** | Validación de forms (sueños, blog, presupuesto) |
| **CSS:** tokens actuales migrados a `src/styles/` | Reutilizar `design-system.css` casi tal cual |

### Rutas SPA objetivo

```
/                    → Home
/agenda              → Agenda
/mapa-suenos         → Mapa de sueños
/blog                → Blog
/inspiracion         → Inspiración
/frases              → Frases
/descubrir           → Quiz
/login               → Auth (modal o página)
/perfil              → Editar perfil
```

---

## 5. Buenas prácticas acordadas

### Código

- [ ] **Un solo Layout** (`SiteHeader`, nav, theme toggle, auth menu)
- [ ] **Hooks compartidos:** `useTheme`, `useAuth`, `useProfile`
- [ ] **Servicios por dominio:** `dreamsService`, `agendaService`, etc.
- [ ] **Sin `!important`** en CSS salvo excepciones documentadas
- [ ] **Imágenes:** subir a Storage, comprimir client-side (webp, max 1200px)
- [ ] **Env:** `.env.local` con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (nunca commitear)

### Supabase

- [ ] **RLS en todas las tablas** con datos de usuario
- [ ] **Policies explícitas** — denegar por defecto
- [ ] **Storage policies** por bucket y `{user_id}/` prefix
- [ ] **Migraciones versionadas** en `supabase/migrations/`
- [ ] **Tipos generados:** `supabase gen types typescript`

### UX / accesibilidad

- [ ] Mantener `aria-*` y focus visible
- [ ] Estados loading / empty / error en cada vista
- [ ] Toasts para feedback (guardado, error de red)
- [ ] Migración de datos localStorage → cuenta (wizard post-login)

### Calidad

- [ ] ESLint + Prettier
- [ ] Vitest para lógica pura (presupuesto, progreso checklist, quiz score)
- [ ] Playwright smoke tests (opcional fase 3)

---

## 6. Plan de trabajo por fases

### Estado actual (14 jun 2026)

| Fase | Estado | Notas |
|------|--------|-------|
| 0 Setup | ✅ Completada | Vite, Supabase, migraciones, env, rutas |
| 1 UI + mock | ✅ Completada | 7 pantallas + [`guia-estilos-frontend.md`](guia-estilos-frontend.md) |
| 2 Auth | ⏳ Pendiente | — |
| 3 Datos reales | ⏳ Pendiente | — |
| 4 Polish + deploy | ⏳ Pendiente | — |

---

### Fase 0 — Setup ✅

- [x] Monorepo con `apps/web` + `package.json` en raíz (`npm run dev`)
- [x] Proyecto Supabase conectado (MCP + `.env.local`)
- [x] 8 migraciones SQL en `supabase/migrations/` + aplicadas en remoto
- [x] Tipos TS generados → `apps/web/src/types/database.types.ts`
- [x] Design system CSS migrado a `apps/web/src/styles/`
- [x] React Router + Layout + dark mode

**Entregable:** app en `localhost:5173` con navegación.

---

### Fase 1 — UI con datos mock ✅

- [x] Capa `apps/web/src/data/mock/` (usuario, viaje Kioto, checklist, sueños×8, blog×6, frases×15, artículos×9, quiz×5)
- [x] Home completa (stats, rituales, 4 destinos, blog teaser, beneficios, 4 testimonios, felicidad)
- [x] Agenda (banner Kioto, progreso por sección, tips, presupuesto 6 meses, marcar todo/nada)
- [x] Mapa (8 destinos, spotlight interactivo, filtros, formulario completo, stats)
- [x] Blog (6 posts con tags/fotos, reflexión, stats, formulario completo)
- [x] Inspiración (artículo destacado, filtros por categoría, 9 cards)
- [x] Frases (frase del día, 15 frases, 5 favoritas, grid completo)
- [x] Descubrir (último resultado, quiz 5 preguntas, sampler de destinos)
- [ ] Pulir responsive fino vs mockups PNG

**Entregable:** app nutrida visualmente; sin Supabase en runtime.

**Próximo paso:** Fase 2 — Auth.

---

### Fase 2 — Auth + perfiles (2–3 días)

- [ ] Pantallas `/login`, `/registro`, recuperar contraseña
- [ ] `supabase.auth.signUp` / `signInWithPassword` / `signOut`
- [ ] Cargar `profiles` tras login; header real (avatar Storage)
- [ ] Proteger rutas que requieran sesión (opcional: modo invitado solo lectura)
- [ ] Reemplazar `mockUser` y botones auth del header
- [ ] Modal o página de editar perfil

**Entregable:** usuario real registrado; perfil en DB.

**Decisiones recomendadas (defaults):** email/password; magic link en fase posterior.

---

### Fase 3 — Datos core con Supabase (4–5 días)

Sustituir mock por servicios + TanStack Query:

| Módulo | Tablas | Storage |
|--------|--------|---------|
| Agenda | `checklist_items`, `trip_energy`, `trip_budgets` | — |
| Mapa | `dreams` | `dream-images` |
| Blog | `blog_posts`, `blog_post_images`, `blog_reflections` | `blog-images` |
| Home | `home_countdowns`, `future_self_messages`, `travel_moments`, `travel_retos`, `happiness_stats` | — |
| Frases | `quotes`, `user_favorite_quotes` | — |
| Quiz | `quiz_results` | — |

- [ ] Capa `src/services/` + hooks (`useDreams`, `useAgenda`, …)
- [ ] Optimistic updates en checklist y sueños
- [ ] Upload de imágenes comprimidas (webp)
- [ ] Wizard migración `localStorage` `devtata-*` → Supabase al primer login
- [ ] Eliminar o aislar `src/data/mock/` tras conectar

**Entregable:** paridad funcional con el HTML original + sync en nube.

---

### Fase 4 — Polish, SEO y QA (2–3 días)

- [ ] Meta tags por ruta (react-helmet-async o similar)
- [ ] Estados loading / empty / error en cada vista
- [ ] Toasts (guardado, error de red)
- [ ] Lazy loading de rutas (`React.lazy`)
- [ ] QA móvil (nav, grids, formularios)
- [ ] Revisar advisors Supabase tras datos reales
- [ ] Vitest: progreso checklist, presupuesto, quiz score

**Entregable:** MVP estable listo para producción.

---

### Fase 5 — Deploy (1–2 días)

- [ ] Front: Vercel / Netlify / Cloudflare Pages
- [ ] Variables `VITE_*` en el hosting
- [ ] Supabase prod: migraciones al día, backups
- [ ] Dominio + HTTPS
- [ ] Analytics ligero (opcional)

**Entregable:** URL pública.

---

### Fase 6 — Post-MVP (backlog)

- [ ] OAuth (Google)
- [ ] Realtime (progreso compartido en pareja)
- [ ] PWA / offline parcial
- [ ] CMS o admin para artículos de inspiración
- [ ] Notificaciones (countdown, metas de felicidad)

---

## 7. Estimación restante

| Fase | Duración estimada | Estado |
|------|-------------------|--------|
| 0 Setup | 1–2 días | ✅ |
| 1 UI mock | 1–2 días restantes | 🔄 |
| 2 Auth | 2–3 días | ⏳ |
| 3 Datos | 4–5 días | ⏳ |
| 4 Polish | 2–3 días | ⏳ |
| 5 Deploy | 1–2 días | ⏳ |
| **Restante MVP** | **~10–15 días** | — |

---

## 8. Decisiones pendientes (acordar antes de Fase 2)

1. **Auth:** ¿solo email/password o también magic link / Google?
2. **Migración localStorage:** ¿obligatoria en primer login o opcional?
3. **CSS:** ¿CSS puro con tokens actuales o Tailwind mapeado a tokens?
4. **Nombre de keys:** ¿renombrar `devtata-*` → `viajecitos-*`?
5. **Contenido editorial:** ¿seed en Supabase o archivos en repo?

---

## 9. Criterios de éxito del Plan 01

- [x] App Vite + React en `apps/web`, ejecutable desde raíz
- [x] Migraciones SQL versionadas en `supabase/migrations/`
- [x] Supabase remoto con tablas + RLS + storage
- [ ] Cero páginas HTML monolíticas en producción (legacy aún en repo)
- [x] Un solo design system en la app React (sin inline legacy)
- [ ] Usuario autenticado con datos persistentes en Supabase
- [ ] Imágenes en Storage (no base64)
- [x] UI navegable con datos mock en todas las rutas
- [ ] RLS verificado en uso real
- [x] Documentación actualizada en `docs/`

---

## 10. Próximo paso inmediato

1. **Cerrar Fase 1:** responsive + comparación con mockups en `docs/mockups/`.
2. **Iniciar Fase 2:** auth email/password + perfil real en header.

Datos mock centralizados en `apps/web/src/data/mock/` — al conectar Supabase (Fase 3) se reemplazan por servicios sin rehacer las pantallas.

---

## 11. Migraciones SQL en el repositorio

Todas las migraciones viven en `supabase/migrations/` como **fuente de verdad** (backup versionado). Flujo acordado:

1. **Crear o editar** el archivo `.sql` en `supabase/migrations/` con timestamp + nombre descriptivo.
2. **Aplicar** la misma SQL en Supabase (MCP `apply_migration` o `supabase db push` en local).
3. **Regenerar tipos** TypeScript → `apps/web/src/types/database.types.ts`.

Archivos aplicados (Plan 01, fase 0):

| Archivo repo | Remoto Supabase |
|--------------|-----------------|
| `20250614100000_profiles_and_auth_trigger.sql` | profiles + trigger auth |
| `20250614100001_dreams.sql` | dreams + enums |
| `20250614100002_agenda.sql` | checklist, energy, budget |
| `20250614100003_blog.sql` | blog posts + reflections |
| `20250614100004_home_rituals.sql` | countdown, moments, retos |
| `20250614100005_quotes_and_quiz.sql` | quotes seed + quiz_results |
| `20250614100006_storage_buckets.sql` | avatars, dream-images, blog-images |
| `20250614100007_security_hardening.sql` | search_path, revoke RPC trigger |
| `20250614100008_drop_avatars_select_policy.sql` | fix policy avatars |

---

*Plan 01 — versión inicial · Referencia: [análisis del proyecto](analisis-proyecto-viajecitoscheck.md)*
