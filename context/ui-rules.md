# UI Rules

Concise rules for building UI in this admin boilerplate.

---

## Visual Direction

- Quiet, utilitarian, reusable dashboard UI.
- Restrained surfaces and clear hierarchy.
- Compact controls and dense but readable layouts.
- Predictable navigation and scan-friendly sections.
- Light and dark theme support.
- Colors, radii, shadows, and typography come from `src/app/globals.css`.
- This boilerplate is intentionally generic. Add project-specific visual language only after a project is created from it.

---

## Component Layering

```text
pages and app-facing modules
  -> src/components/common wrappers
  -> src/components/ui primitives
```

- Check `src/components/common` and `context/ui-registry.md` before building UI.
- Pages should not import from `@/components/ui/*` directly.
- If a required wrapper is missing, create the smallest useful wrapper in `src/components/common`.
- Import `cn` from `@/lib/utils`.

---

## Layout

- Use the authenticated Sidebar and Header shell already wired in `src/app/layout.tsx`.
- Navigation belongs in `src/components/layout/sidebar.config.ts`.
- Current shell uses desktop Sidebar and Header for authenticated users.
- `--sidebar-width` is `16rem`; `--sidebar-width-collapsed` is `4rem`.
- `--header-height` is `56px`.
- Use clear sections and compact dashboard layouts.
- Keep text fitted to its parent across mobile and desktop.
- Do not hardcode route lists in pages.

---

## Typography

- Use Geist Sans for UI text and Geist Mono for code.
- Use `Heading` for all new or modified headings.
- Heading sizes map to `.ui-h-2xl`, `.ui-h-xl`, `.ui-h-lg`, `.ui-h-md`, `.ui-h-sm`, and `.ui-h-xs`.
- Use `text-muted-foreground` for supporting labels and secondary copy.
- Do not create one-off heading scales in pages.

---

## Cards and Panels

- Use `UICard` for reusable card surfaces.
- Use `StatCard` for metric cards.
- Use existing modals, drawers, side panels, and settings layouts before building new framed surfaces.
- Keep cards compact and avoid card-inside-card layouts unless a wrapper already establishes that pattern.
- Use token classes such as `bg-card`, `text-card-foreground`, `border-border`, and shadow variables where needed.

---

## Buttons and Actions

- Use `UIButton` from `src/components/common/UIButton`.
- Do not render `@/components/ui/button` directly from pages.
- Use Lucide icons for familiar actions.
- Icon-only actions require an accessible label or tooltip.
- Prefer one visually primary action per card, modal footer, or toolbar.
- Destructive and confirmation flows use `UIConfirm` and shared messages where available.

Common icon conventions:

| Action | Suggested Icon |
| --- | --- |
| Create | `Plus`, `UserPlus` |
| View | `Eye` |
| Edit | `Pencil` |
| Save | `Save` |
| Cancel/close | `X` |
| Back | `ArrowLeft` |
| Export/download | `Download` |
| Confirm | `Check` |
| Delete | `Trash2` |

---

## Forms

- Use `src/components/common/form/Form.tsx` and `Fields.tsx` where possible.
- Keep labels, invalid states, helper text, and control spacing consistent.
- Validate external or unknown input at server and API boundaries.
- Use `TagInput`, `DateRangePicker`, or another existing wrapper before building replacements.
- Form submit/cancel actions should use `UIButton`.

---

## Tables, Filters, and Pagination

- Use `DataTable` for tabular data.
- Use wrappers such as `SearchBar`, `ViewFilters`, `FiltersDrawer`, `ToolbarChips`, `SavedViews`, and `PaginationBar`.
- Every data view needs intentional loading, empty, and error states.
- Avoid recreating sorting, export, filter, or pagination patterns in route pages.

---

## Status, Loading, and Feedback

- Use `StatusBadge` for state, urgency, and pass/fail outcomes.
- Status pills use semantic utilities: `bg-{status}-subtle`, `border-{status}`, and `text-{status}-subtle-foreground`.
- Use `AsyncStates`, `Loader`, and `LoadingOverlay` for asynchronous feedback.
- Use `src/lib/toast.ts` for toast notifications.
- Use `src/lib/messages.ts` for reusable confirmation and shared copy.
- Never expose raw internal errors to users.

---

## Icons

- Use `lucide-react`.
- Common sizes are `h-4 w-4` inline and `h-5 w-5` for larger controls.
- Keep icon choice and sizing consistent with neighboring UI.
- Decorative icons should use muted/accent surfaces, not hardcoded colors.

---

## Tailwind v4

- Tokens are defined in `src/app/globals.css` and exposed through `@theme inline`.
- Only variables mapped through `@theme inline` generate standard Tailwind token utilities.
- Semantic status utilities are explicitly declared in `@layer utilities`.
- Tailwind's standard spacing and sizing scale is the current spacing system.
- Do not create a separate color system in `tailwind.config.ts`.
- Use token utilities and `cn` for class composition.

---

## Do Nots

- Do not import base UI primitives directly from pages.
- Do not hardcode raw colors, shadows, radii, or route lists in new app UI.
- Do not invent custom spacing values when Tailwind spacing or an existing component pattern is sufficient.
- Do not create parallel navigation, notification, confirmation, auth, form, or base UI systems.
- Do not rewrite user-visible copy unless requested.
- Do not add client-specific product language to this boilerplate context.
