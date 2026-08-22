@AGENTS.md

# CLAUDE.md

Contexto del proyecto para Claude Code. Portfolio profesional de Ayen Medina Camargo, Full Stack Engineer.

## Regla fundamental

El diseño visual YA ESTÁ DEFINIDO. No rediseñar. El objetivo es implementar fielmente el diseño de referencia (archivos HTML originales), no inventar una nueva dirección visual. Si hay ambigüedad, preguntar antes de decidir.

## Stack tecnológico

- Next.js (App Router, TypeScript)
- React
- TypeScript
- Tailwind CSS (utility-first, SIN CSS Modules, SIN archivos .css por componente)
- Motion (animaciones) — aún no instalado
- ESLint

## Dirección visual

Modernista / Editorial / Digital / Experimental. Producto digital personal, no plantilla de CV genérica.

- Evitar estética SaaS genérica
- Evitar exceso de border-radius
- Evitar sobrecargar la interfaz con animaciones
- Tipografía protagonista, composición editorial, espacio generoso

## Design tokens (definidos en tailwind.config.ts)

Colores:
- Background: `#141210` (bg-bg)
- Texto principal: `#F5F1EA` (text-text)
- Texto secundario: `#B4ACA0` (text-text-secondary)
- Texto terciario: `#766F63` (text-text-tertiary)
- Accent naranja: `#E4712E` (text-accent / bg-accent)
- Accent hover: `#F0895A` (accent-hover)
- Bordes: `rgba(255,255,255,0.08)` a `rgba(255,255,255,0.18)` (border-light, border-hover, etc.)

Tipografía:
- Space Grotesk (font-grotesk) — headings
- Manrope (font-manrope) — body text
- IBM Plex Mono (font-mono) — labels, meta info, botones

Border radius: `3px` (rounded-minimal) o `999px` (rounded-pill). Nunca border-radius grande.

Espaciado horizontal estándar: `clamp(24px, 6vw, 80px)` (px-gutter, ya definido en Tailwind config)

## Arquitectura de carpetas

src/
app/ → páginas (App Router)
layout.tsx → RootLayout, ya incluye Header + Footer
page.tsx → Home (en desarrollo)
globals.css → estilos globales, imports de fuentes
components/
layout/
Header.tsx → ✅ hecho (nav desktop + mobile menu)
Footer.tsx → ✅ hecho (copyright + social links)
sections/ → secciones de página (Hero, SelectedWork, etc.) — vacío aún
ui/ → componentes UI reutilizables (Button, Badge, etc.) — vacío aún
motion/ → componentes de animación — vacío aún
data/
projects.ts → ✅ hecho, array de proyectos
experience.ts → ✅ hecho, array de experiencia laboral
types/
index.ts → ✅ hecho, interfaces TypeScript (Project, ExperienceItem, etc.)


## Convenciones de código

1. **Solo Tailwind utility classes.** Nunca crear archivos `.css` ni `.module.css` por componente. Los estilos van directamente en `className` dentro del JSX.
2. **Componentes funcionales con TypeScript.** Props tipadas explícitamente, nunca `any`.
3. **Client Components solo cuando sea necesario** (`'use client'` únicamente si se usa `useState`, `useEffect`, event handlers, hooks de Next como `usePathname`). Todo lo demás debe ser Server Component por defecto.
4. **Datos en arrays/objetos separados** (carpeta `data/`), no hardcodeados dentro del JSX del componente, siguiendo el patrón ya usado en `Header.tsx` (navLinks) y `Footer.tsx` (socialLinks).
5. **`<Link>` de Next.js para rutas internas, `<a>` normal para links externos** (con `target="_blank" rel="noopener noreferrer"` cuando aplica).
6. Nombres de archivos de componentes en PascalCase (`Header.tsx`, `ProjectCard.tsx`).
7. Alias de imports: `@/` apunta a `src/` (ej: `@/components/layout/Header`, `@/data/projects`).

## Git workflow

- Rama principal de trabajo: `develop` (NO trabajar directo en `main`)
- Cuando una versión esté lista, merge de `develop` → `main`
- Cada push a `develop` o `main` dispara CI (GitHub Actions): type-check + build
- Commits siguen convención: `feat:`, `fix:`, `chore:`, `docs:`, `ci:`

## CI configurado

`.github/workflows/ci.yml` ejecuta en cada push/PR a `develop` y `main`:
1. Checkout code
2. Setup Node.js 22.x
3. `npm ci` (instalar dependencias)
4. `npm run type-check` (`tsc --noEmit`)
5. `npm run build`

## Estado actual del proyecto

### Completado
- Setup inicial de Next.js con `create-next-app` (TypeScript, Tailwind, App Router, src/ directory)
- Repositorio en GitHub conectado, rama `develop` activa
- CI/CD básico funcionando
- `Header.tsx` — navegación desktop + menú mobile con animación hamburger→X
- `Footer.tsx` — copyright dinámico + links sociales
- `layout.tsx` — integra Header y Footer globalmente
- `data/projects.ts` — 5 proyectos (3 featured: RoadIT, Licensing, Sententia; 2 brief: Banco de la República, INNLAB)
- `data/experience.ts` — 4 posiciones laborales
- `types/index.ts` — interfaces: Project, ExperienceItem, TechCategory, NavItem, LabExperiment, SocialLink

### En progreso
- Página Home (`src/app/page.tsx`) — aún no iniciada. Debe tener 6 secciones:
  1. Hero (badge + título + descripción + 2 CTAs + elemento geométrico animado)
  2. Selected Work (3 proyectos featured desde `data/projects.ts`)
  3. Approach — "How I work" (4 columnas: número + título + descripción)
  4. Experience (timeline desde `data/experience.ts`)
  5. Lab Teaser (2 experimentos)
  6. CTA final ("Let's build something" + links de contacto)

### Pendiente
- Páginas: `/about`, `/work`, `/work/[slug]`, `/lab`, `/contact`
- Componentes UI reutilizables (Button, Badge, TechTag, ProjectCard)
- Animaciones con Motion (aún no instalado)
- Elemento 3D (Fase 2, después de completar Fase 1 — portfolio sin 3D)
- Sección /lab con experimentos reales (motion studies, layout variations)
- Responsive QA, Accessibility QA, Performance QA, SEO
- Deploy (plataforma aún sin definir; posiblemente GitHub Pages o alguna gratuita)

## Referencia visual

Los archivos HTML originales del diseño (Home_dc.html, About_dc.html, Work_dc.html, Lab_dc.html, Contact_dc.html, Nav_dc.html, Project-*.html) son la fuente de verdad visual. Contienen la estructura, spacing, animaciones y jerarquía exactos que se deben replicar fielmente en React/Next.js — no copiar el HTML tal cual, sino reinterpretarlo en componentes React manteniendo el resultado visual idéntico.

## Lo que NO hacer

- No usar CSS Modules ni archivos .css por componente
- No usar border-radius grande / estética redondeada
- No agregar dependencias innecesarias sin justificación
- No crear componentes para elementos que aparecen una sola vez sin necesidad de reutilización
- No introducir chat con IA, voz, o asistentes conversacionales
- No tomar decisiones de diseño importantes por cuenta propia cuando el diseño de referencia ya tiene una respuesta — si hay ambigüedad real, preguntar

## Convenciones de commits

- Nunca incluir co-autoría de Claude Code ni trailers tipo "Co-Authored-By: Claude" / "Generated with Claude Code" en los mensajes de commit
- Los commits deben verse como escritos directamente por el autor del proyecto
- Después de cada tarea que modifique código, hacer commit siguiendo la convención feat:/fix:/chore:/docs:/refactor:/ci: — pero NUNCA hacer push automáticamente sin           confirmación explícita