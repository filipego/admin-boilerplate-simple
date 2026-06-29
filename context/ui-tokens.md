# UI Tokens

`src/app/globals.css` is the source of truth for the boilerplate's current design tokens. If this file and `globals.css` disagree, follow `globals.css` and update this file.

---

## How Tokens Become Utilities

Only variables mapped inside `@theme inline` automatically become Tailwind utilities.

```tsx
className="bg-background text-foreground border-border"
className="bg-card text-card-foreground"
className="text-muted-foreground ring-ring"
```

Semantic status utilities are manually declared in `@layer utilities`. Brand variables such as `--brand-1` do not currently generate classes such as `bg-brand-1`.

The app uses Tailwind's standard spacing and sizing scale. There are no custom spacing tokens in `globals.css`.

---

## Theme-Mapped Tokens

| Role | Source Variable | Example Utilities |
| --- | --- | --- |
| Page | `--background`, `--foreground` | `bg-background`, `text-foreground` |
| Card | `--card`, `--card-foreground` | `bg-card`, `text-card-foreground` |
| Popover | `--popover`, `--popover-foreground` | `bg-popover`, `text-popover-foreground` |
| Primary | `--primary`, `--primary-foreground` | `bg-primary`, `text-primary-foreground` |
| Secondary | `--secondary`, `--secondary-foreground` | `bg-secondary`, `text-secondary-foreground` |
| Muted | `--muted`, `--muted-foreground` | `bg-muted`, `text-muted-foreground` |
| Accent | `--accent`, `--accent-foreground` | `bg-accent`, `text-accent-foreground` |
| Destructive | `--destructive` | `bg-destructive`, `text-destructive` |
| Border, input, ring | `--border`, `--input`, `--ring` | `border-border`, `border-input`, `ring-ring` |
| Charts | `--chart-1` through `--chart-5` | `bg-chart-1`, `stroke-chart-1` |
| Sidebar | `--sidebar` and related sidebar tokens | `bg-sidebar`, `text-sidebar-foreground`, `border-sidebar-border` |
| Fonts | `--font-geist-sans`, `--font-geist-mono` | `font-sans`, `font-mono` |
| Radius | `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl` | `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl` |

---

## Light Theme Values

| Variable | Current Value |
| --- | --- |
| `--background` | `oklch(1 0 0)` |
| `--foreground` | `oklch(0.145 0 0)` |
| `--card` / `--popover` | `oklch(1 0 0)` |
| `--card-foreground` / `--popover-foreground` | `oklch(0.145 0 0)` |
| `--primary` | `oklch(0.205 0 0)` |
| `--primary-foreground` | `oklch(0.985 0 0)` |
| `--secondary`, `--muted`, `--accent` | `oklch(0.97 0 0)` |
| `--secondary-foreground`, `--accent-foreground` | `oklch(0.205 0 0)` |
| `--muted-foreground` | `oklch(0.556 0 0)` |
| `--destructive` | `oklch(0.577 0.245 27.325)` |
| `--border`, `--input` | `oklch(0.922 0 0)` |
| `--ring` | `oklch(0.708 0 0)` |
| `--sidebar` | `oklch(0.985 0 0)` |
| `--sidebar-foreground` | `oklch(0.145 0 0)` |
| `--sidebar-primary` | `oklch(0.205 0 0)` |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` |
| `--sidebar-accent` | `oklch(0.97 0 0)` |
| `--sidebar-accent-foreground` | `oklch(0.205 0 0)` |
| `--sidebar-border` | `oklch(0.922 0 0)` |
| `--sidebar-ring` | `oklch(0.708 0 0)` |

---

## Dark Theme Values

| Variable | Current Value |
| --- | --- |
| `--background` | `oklch(0.154 0 89.9)` |
| `--foreground` | `oklch(0.985 0 0)` |
| `--card` / `--popover` | `oklch(0.205 0 0)` |
| `--card-foreground` / `--popover-foreground` | `oklch(0.985 0 0)` |
| `--primary` | `oklch(0.922 0 0)` |
| `--primary-foreground` | `oklch(0.205 0 0)` |
| `--secondary`, `--muted`, `--accent` | `oklch(0.269 0 0)` |
| `--secondary-foreground`, `--accent-foreground` | `oklch(0.985 0 0)` |
| `--muted-foreground` | `oklch(0.708 0 0)` |
| `--destructive` | `oklch(0.704 0.191 22.216)` |
| `--border` | `oklch(1 0 0 / 10%)` |
| `--input` | `oklch(1 0 0 / 15%)` |
| `--ring` | `oklch(0.556 0 0)` |
| `--sidebar` | `oklch(0.205 0 0)` |
| `--sidebar-foreground` | `oklch(0.985 0 0)` |
| `--sidebar-primary` | `oklch(0.488 0.243 264.376)` |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` |
| `--sidebar-accent` | `oklch(0.269 0 0)` |
| `--sidebar-accent-foreground` | `oklch(0.985 0 0)` |
| `--sidebar-border` | `oklch(1 0 0 / 10%)` |
| `--sidebar-ring` | `oklch(0.556 0 0)` |

---

## Brand and Chart Values

| Slot | Light | Dark |
| --- | --- | --- |
| `--brand-1` | `oklch(0.646 0.222 41.116)` | `oklch(0.556 0.2 41.116)` |
| `--brand-2` | `oklch(0.6 0.118 184.704)` | `oklch(0.51 0.1 184.704)` |
| `--brand-3` | `oklch(0.398 0.07 227.392)` | `oklch(0.308 0.06 227.392)` |
| `--brand-4` | `oklch(0.828 0.189 84.429)` | `oklch(0.738 0.17 84.429)` |
| `--brand-5` | `oklch(0.769 0.188 70.08)` | `oklch(0.679 0.17 70.08)` |
| `--brand-6` | `oklch(0.577 0.245 27.325)` | `oklch(0.487 0.22 27.325)` |
| `--chart-1` | `oklch(0.646 0.222 41.116)` | `oklch(0.488 0.243 264.376)` |
| `--chart-2` | `oklch(0.6 0.118 184.704)` | `oklch(0.696 0.17 162.48)` |
| `--chart-3` | `oklch(0.398 0.07 227.392)` | `oklch(0.769 0.188 70.08)` |
| `--chart-4` | `oklch(0.828 0.189 84.429)` | `oklch(0.627 0.265 303.9)` |
| `--chart-5` | `oklch(0.769 0.188 70.08)` | `oklch(0.645 0.246 16.439)` |

---

## Semantic Status Tokens

| Family | Tokens |
| --- | --- |
| Success | `--success`, `--success-foreground`, `--success-subtle`, `--success-subtle-foreground`, `--success-border`, `--success-ring` |
| Warning | `--warning`, `--warning-foreground`, `--warning-subtle`, `--warning-subtle-foreground`, `--warning-border`, `--warning-ring` |
| Error | `--error`, `--error-foreground`, `--error-subtle`, `--error-subtle-foreground`, `--error-border`, `--error-ring` |
| Info | `--info`, `--info-foreground`, `--info-subtle`, `--info-subtle-foreground`, `--info-border`, `--info-ring` |

`globals.css` explicitly defines these utility families for `success`, `warning`, `error`, and `info`:

- `bg-{status}`
- `bg-{status}-subtle`
- `text-{status}`
- `text-{status}-foreground`
- `text-{status}-subtle-foreground`
- `border-{status}`
- `ring-{status}`

There is no `bg-{status}-subtle-hover` utility in the current CSS.

---

## Typography Tokens

Heading utilities are defined in `@layer utilities` and are used by `Heading`.

| Utility | Mobile Size / Line | Desktop Size / Line | Weight |
| --- | --- | --- | --- |
| `.ui-h-2xl` | `2rem` / `2.5rem` | `3.375rem` / `2.75rem` | `600` |
| `.ui-h-xl` | `1.5rem` / `2rem` | `3.125rem` / `2.5rem` | `600` |
| `.ui-h-lg` | `1.25rem` / `1.75rem` | `1.75rem` / `1.875rem` | `600` |
| `.ui-h-md` | `1rem` / `1.5rem` | `1.25rem` / `1.75rem` | `600` |
| `.ui-h-sm` | `0.875rem` / `1.25rem` | `1rem` / `1.5rem` | `500` |
| `.ui-h-xs` | `0.75rem` / `1rem` | `0.75rem` / `1rem` | `500` |

---

## Radius, Shadows, and Layout

| Variable | Current Value | Current Use |
| --- | --- | --- |
| `--radius` | `0.625rem` | Base radius |
| `--radius-sm` | `calc(var(--radius) - 4px)` | Tailwind mapped radius |
| `--radius-md` | `calc(var(--radius) - 2px)` | Tailwind mapped radius |
| `--radius-lg` | `var(--radius)` | Tailwind mapped radius |
| `--radius-xl` | `calc(var(--radius) + 4px)` | Tailwind mapped radius |
| `--shadow-card` | `0 1px 2px 0 rgb(0 0 0 / 0.06)` | Card shadow token |
| `--shadow-popover` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.05)` | Popover shadow token |
| `--shadow-elev-1` | `0 1px 2px 0 rgb(0 0 0 / 0.06)` | First elevation |
| `--shadow-elev-2` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` | Second elevation |
| `--shadow-elev-3` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` | Third elevation |
| `--sidebar-width` | `16rem` | Expanded Sidebar |
| `--sidebar-width-collapsed` | `4rem` | Collapsed Sidebar |
| `--header-height` | `56px` | Header height |

---

## Invariants

- `src/app/globals.css` remains the exact source of truth.
- After any global token or utility change, update `context/ui-tokens.md` and `context/ui-rules.md` in the same work unit.
- After reusable component or pattern changes, update `context/ui-registry.md`.
- Use theme-mapped utilities, explicit semantic utilities, or direct CSS-variable references.
- Do not copy raw color or shadow values into app-facing components unless updating token definitions or documentation.
