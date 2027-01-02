# ADR-002 — Frontend por funcionalidades

**Estado** — Aceptada para el MVP de [MOBA Dates](../../README.md).

## Contexto

La portada actual en `src/app/page.tsx` es un prototipo. Queremos poder modificar Discover, el chat o el perfil sin tener que buscar su interfaz, estado y consultas en carpetas globales. Conservamos el monolito y las capas del servidor del [ADR-001](001-arquitectura-por-capas.md).

## Decisión

Organizaremos el frontend por funcionalidades. Las páginas compondrán las vistas y cada funcionalidad reunirá los archivos que cambian juntos. Crearemos las carpetas a medida que hagan falta.

### Estructura prevista

```text
src/
├── app/
│   ├── (public)/      # Portada
│   ├── (auth)/        # Inicio de sesión y registro
│   ├── (private)/     # Onboarding, Discover, matches, chat, perfil y ajustes
│   ├── api/           # Route Handlers del servidor
│   ├── layout.tsx
│   └── globals.css
├── features/
│   ├── landing/
│   ├── onboarding/
│   ├── discover/
│   ├── matches/
│   ├── chat/
│   ├── profile/
│   ├── settings/
│   └── subscription/
├── components/
│   ├── ui/            # Button, Dialog, Icon
│   ├── layout/        # Cabecera, barra lateral y navegación móvil
│   └── shared/        # RankBadge, HeroAvatar, ReportDialog
├── hooks/
├── lib/
├── config/
└── types/
```

Los grupos de rutas permiten compartir layouts sin cambiar las URL. El nombre `(private)` solo organiza las rutas. El servidor debe autenticar al usuario y los servicios deben autorizar cada operación.

### Dentro de una funcionalidad

Por ejemplo, la página `app/(private)/discover/page.tsx` compondrá la vista de Discover con estas piezas.

| Carpeta en `features/discover/` | Responsabilidad | Ejemplos |
|---|---|---|
| `components/` | Renderizar la interfaz y capturar interacciones | `player-card.tsx`, `match-dialog.tsx` |
| `hooks/` | Coordinar gestos, consultas y mutaciones | `use-swipe.ts`, `use-like.ts` |
| `api/` | Consumir la API desde el navegador con `fetch` | `get-candidates.ts`, `like-player.ts` |
| `utils/` | Transformar datos para presentarlos | `format-compatibility.ts` |
| `constants/` | Configurar interacciones propias de la vista | `swipe-config.ts` |
| `types/` | Definir tipos exclusivos de la interfaz | `discover.types.ts` |

### Dependencias y reutilización

- Las páginas pueden componer varias funcionalidades. Evitaremos que una funcionalidad importe detalles internos de otra.
- Mantendremos cada componente junto a su funcionalidad hasta que otra lo necesite. Por ejemplo, si Discover y el perfil muestran el mismo rango, extraeremos `RankBadge` a `components/shared/`.
- Los componentes de `ui/` serán independientes del negocio. Centralizaremos **Material Symbols Rounded** en `Icon` para unificar tamaños y estados de relleno.
- Reservaremos `hooks/`, `lib/`, `config/` y `types/` de la raíz para recursos compartidos. Reutilizaremos los contratos de `dtos/` que sean seguros para el navegador.
- El código del navegador nunca importará servicios, repositorios, conexiones de base de datos ni adaptadores privados del servidor.

### Renderizado y flujo de datos

Usaremos Server Components por defecto. Para la carga inicial, una página puede obtener la identidad y llamar a los servicios directamente en el servidor. Pasará a la vista solo los datos serializables que necesite. Limitaremos `"use client"` a las partes interactivas, como formularios, gestos y ventanas de chat.

Ejemplo de un like en Discover

1. El usuario pulsa el corazón en `PlayerCard`. El hook `useLike` coordina la actualización de la interfaz.
2. La función `likePlayer` envía la solicitud a `POST /api/likes`. El Route Handler autentica al usuario y valida el DTO.
3. El servicio autoriza la operación, registra el like y crea el match si hay reciprocidad.
4. La vista muestra el diálogo de match solo cuando el servidor lo confirma. Si la solicitud falla, revierte cualquier cambio optimista y permite reintentar.

### Estado y herramientas previstas

| Necesidad | Elección |
|---|---|
| Estado local de un diálogo o gesto | `useState` |
| Transiciones entre pasos del onboarding | `useReducer` cuando haya varias transiciones relacionadas |
| Sesión | Clerk |
| Filtros que deban sobrevivir a la navegación | Parámetros de la URL |
| Formularios y validación | React Hook Form y Zod, con validación también en el servidor |
| Caché, paginación y mutaciones del cliente | TanStack Query |
| Estilos, componentes y animaciones | Tailwind CSS, shadcn/ui y Motion |

Incorporaremos las librerías según las necesidades de cada pantalla. Evaluaremos Zustand si aparece estado compartido del cliente que resulte difícil gestionar mediante composición. La elección del transporte del chat queda abierta según las [especificaciones](../../SPECS.md).

## Alternativas y consecuencias

Agrupar todos los componentes y hooks en carpetas globales simplificaría la estructura inicial, pero dispersaría los cambios de cada pantalla. Una división más estricta como Feature-Sliced Design añadiría convenciones que aún no necesitamos. Con la organización elegida, al reutilizar una pieza tendremos que decidir qué parte es común y qué comportamiento sigue perteneciendo a cada funcionalidad.

Al reemplazar el prototipo, moveremos las secciones y perfiles de ejemplo a `features/landing/`. La portada pública seguirá usando datos de ejemplo. Los perfiles reales se mostrarán en Discover tras la autenticación.
