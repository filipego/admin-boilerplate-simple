# UI Context

## Theme Direction

The boilerplate uses a quiet, token-driven dashboard UI for reusable admin products. Prefer dense but readable layouts, restrained surfaces, predictable navigation, compact controls, and clear data hierarchy.

## Global Token Source

All global theme tokens live in `src/app/globals.css`.

- Tailwind v4 is imported with `@import "tailwindcss"`.
- Animation utilities come from `tw-animate-css`.
- Dark mode uses `@custom-variant dark (&:is(.dark *))`.
- `@theme inline` maps CSS variables to Tailwind tokens.
- `ThemeProvider` uses `next-themes` with `attribute="class"` and `defaultTheme="system"`.

## Color Tokens

Use Tailwind token classes such as `bg-background`, `text-foreground`, `bg-card`, `border-border`, `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, and sidebar/chart tokens.

| Role | CSS Variable |
| --- | --- |
| Page background | `--background` |
| Main text | `--foreground` |
| Card surface/text | `--card`, `--card-foreground` |
| Popover surface/text | `--popover`, `--popover-foreground` |
| Primary action/text | `--primary`, `--primary-foreground` |
| Secondary surface/text | `--secondary`, `--secondary-foreground` |
| Muted surface/text | `--muted`, `--muted-foreground` |
| Accent surface/text | `--accent`, `--accent-foreground` |
| Destructive | `--destructive` |
| Border/input/ring | `--border`, `--input`, `--ring` |
| Chart palette | `--chart-1` through `--chart-5` |
| Sidebar palette | `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-accent`, `--sidebar-border`, `--sidebar-ring` |
| Brand palette | `--brand-1` through `--brand-6` |
| Semantic states | `--success`, `--warning`, `--error`, `--info` plus `*-foreground`, `*-subtle`, `*-subtle-foreground`, `*-border`, `*-ring` |

Do not hardcode hex, RGB, OKLCH, or named colors in app UI. Change or extend tokens when a reusable visual decision is needed.

## Typography

| Role | Token/Component |
| --- | --- |
| UI text | Geist Sans through `--font-geist-sans` and `--font-sans` |
| Code/mono text | Geist Mono through `--font-geist-mono` and `--font-mono` |
| Headings | `src/components/common/Heading.tsx` |

Heading utilities are declared in `@layer utilities`:

- `.ui-h-2xl`
- `.ui-h-xl`
- `.ui-h-lg`
- `.ui-h-md`
- `.ui-h-sm`
- `.ui-h-xs`

Each size uses CSS variables such as `--h-lg-size`, `--h-lg-line`, `--h-lg-size-lg`, `--h-lg-line-lg`, and `--h-lg-weight`.

## Radius, Shadows, and Layout Tokens

| Context | Token |
| --- | --- |
| Base radius | `--radius` |
| Tailwind radius mapping | `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl` |
| Card shadow | `--shadow-card` |
| Popover shadow | `--shadow-popover` |
| Elevation | `--shadow-elev-1`, `--shadow-elev-2`, `--shadow-elev-3` |
| Sidebar sizing | `--sidebar-width`, `--sidebar-width-collapsed` |
| Header height | `--header-height` |

Keep cards and panels compact. Avoid large decorative containers unless a shared wrapper already establishes that pattern.

## Utility Classes

`globals.css` declares semantic utilities for success, warning, error, and info states:

- `bg-success`, `bg-success-subtle`, `text-success`, `text-success-foreground`, `text-success-subtle-foreground`, `border-success`, `ring-success`
- `bg-warning`, `bg-warning-subtle`, `text-warning`, `text-warning-foreground`, `text-warning-subtle-foreground`, `border-warning`, `ring-warning`
- `bg-error`, `bg-error-subtle`, `text-error`, `text-error-foreground`, `text-error-subtle-foreground`, `border-error`, `ring-error`
- `bg-info`, `bg-info-subtle`, `text-info`, `text-info-foreground`, `text-info-subtle-foreground`, `border-info`, `ring-info`

Masonry helper classes `.my-masonry-grid` and `.my-masonry-grid_column` support `react-masonry-css`.

## Component Library

- `src/components/ui` contains low-level Radix/shadcn-like primitives.
- `src/components/common` contains app-facing wrappers and reusable admin components.
- Pages should use common wrappers. If a needed wrapper is missing, create a small wrapper in `src/components/common`.
- Import `cn` from `@/lib/utils`.

Common wrappers and helpers include `UIButton`, `UICard`, `UIAvatar`, `UIModal`, `UIModalTwoColumn`, `UIConfirm`, `PageHeader`, `Heading`, `ContentTabs`, `DataTable`, `StatusBadge`, `StatCard`, `Chart`, `SearchBar`, `ViewFilters`, `FiltersDrawer`, `PaginationBar`, `AsyncStates`, `LoadingOverlay`, `Loader`, `UITooltip`, `CopyButton`, `UserAvatarMenu`, `DateRangePicker`, `CommandPalette`, `TagInput`, `KanbanBoard`, `NotesBoard`, `CompressionSettings`, `CsvImport`, `FullCalendar`, `SmallCalendar`, `SidePanel`, `DrawerForm`, `ModalForm`, `SavedViews`, `ToolbarChips`, `FeatureFlags`, `ActivityFeed`, `Stepper`, `Kbd`, and `form/Form` plus `form/Fields`.

## Layout Patterns

- Root app shell lives in `src/app/layout.tsx`.
- Authenticated shell uses Sidebar on desktop and Header above page content.
- Navigation items belong in `src/components/layout/sidebar.config.ts`.
- Current routes are `/dashboard`, `/examples`, `/users`, `/reports`, and `/profile`.
- Use dashboard-style layouts with clear sections, data density, and scan-friendly controls.

## Icons

- Use `lucide-react`.
- Use familiar icon-only buttons for compact actions when the action is obvious.
- Prefer `h-4 w-4` inline and `h-5 w-5` for larger controls.
- Add labels or tooltips for icon-only actions.
