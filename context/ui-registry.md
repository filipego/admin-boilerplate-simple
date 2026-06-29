# UI Registry

Living registry of reusable app-facing UI. Read this before building a component and update it when reusable components or established patterns change.

---

## How to Use

1. Check whether a matching wrapper or pattern already exists.
2. Reuse it from `src/components/common`.
3. If no wrapper exists, create the smallest reusable wrapper in `src/components/common`.
4. Keep base primitive imports inside `src/components/common` and `src/components/ui`.
5. Update this registry when the reusable UI surface changes.

---

## Core Wrappers

| Component | Path | Purpose |
| --- | --- | --- |
| `Heading` | `src/components/common/Heading.tsx` | Required heading abstraction backed by `.ui-h-*` utilities |
| `UIButton` | `src/components/common/UIButton.tsx` | App-facing button wrapper |
| `UICard` | `src/components/common/UICard.tsx` | Reusable card wrapper |
| `UIAvatar` | `src/components/common/UIAvatar.tsx` | Avatar display wrapper |
| `UITooltip` | `src/components/common/UITooltip.tsx` | Tooltip wrapper |
| `PageHeader` | `src/components/common/PageHeader.tsx` | Page title and action layout |
| `Breadcrumbs` | `src/components/common/Breadcrumbs.tsx` | Breadcrumb navigation |
| `Kbd` | `src/components/common/Kbd.tsx` | Keyboard shortcut styling |

---

## Dialogs and Panels

| Component | Purpose |
| --- | --- |
| `UIModal` | Standard modal |
| `UIModalTwoColumn` | Two-column modal layout |
| `UIConfirm` | Confirmation and destructive flows |
| `ModalForm` | Form inside modal |
| `DrawerForm` | Form inside drawer |
| `SidePanel` | Side panel content |
| `SettingsLayout` | Settings-style section layout |

---

## Data Display and Navigation

| Component | Purpose |
| --- | --- |
| `DataTable` | Shared TanStack table wrapper |
| `Chart` | Recharts-based chart wrapper |
| `StatCard` | Dashboard metric card |
| `StatusBadge` | Semantic status pill |
| `ActivityFeed` | Activity list |
| `ContentTabs` | Content-level tabs |
| `PaginationBar` | Pagination controls |
| `ProgressMini` | Compact progress display |
| `FullCalendar` | Calendar display |
| `SmallCalendar` | Compact calendar display |
| `Stepper` | Multi-step indicator |

---

## Search and Filtering

| Component | Purpose |
| --- | --- |
| `SearchBar` | Search input with icon |
| `ViewFilters` | View-level filter controls |
| `FiltersDrawer` | Filter controls in a drawer |
| `ToolbarChips` | Active filter chips |
| `SavedViews` | Saved view/filter state |
| `CommandPalette` | Command search and navigation |

---

## Forms and Inputs

| Component | Purpose |
| --- | --- |
| `form/Form` and `form/Fields` | Shared form structure and registered fields |
| `TagInput` | Tag entry |
| `DateRangePicker` | Date range selection |
| `CopyButton` | Copy-to-clipboard action |
| `CsvImport` | CSV import flow |

---

## Async and Feedback

| Component | Purpose |
| --- | --- |
| `AsyncStates` | Loading, empty, and error states |
| `Loader` | Loading indicator |
| `LoadingOverlay` | Blocking loading state |
| `ErrorBoundary` | UI error boundary |
| `Notifications` | Notification display |

---

## Specialized Reusable UI

| Component | Purpose |
| --- | --- |
| `KanbanBoard` | Kanban-style board |
| `NotesBoard` | Notes board |
| `FeatureFlags` | Feature flag display/control pattern |
| `FileListItem` | File row/list item |
| `CompressionSettings` | Image/file compression controls |
| `UserAvatarMenu` | Authenticated user avatar menu |

Before using a specialized component, inspect its current props and local usage.

---

## Established Layout Patterns

| Pattern | Current Implementation |
| --- | --- |
| Root shell | `src/app/layout.tsx` wraps children in `ThemeProvider` and authenticated `AuthShell` |
| Navigation | `src/components/layout/sidebar.config.ts` owns route lists |
| Header | `src/components/layout/Header.tsx` |
| Sidebar | `src/components/layout/Sidebar.tsx`, `MobileSidebar.tsx`, and related layout helpers |
| Theme provider | `src/components/providers/ThemeProvider.tsx` uses `next-themes` and Sonner toaster |
| Forms | Prefer shared `form/Form` and `form/Fields` wrappers |
| Uploads | Use `src/components/uploader` helpers and existing API routes |

---

## Registry Rules

- Add new reusable UI here when it becomes a shared pattern.
- Remove entries only when the component is actually removed from the codebase.
- Do not document project-specific UI that does not exist in this boilerplate.
