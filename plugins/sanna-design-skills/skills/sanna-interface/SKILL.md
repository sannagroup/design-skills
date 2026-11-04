---
name: sanna-interface
description: "Designs and updates Sanna web apps and internal tools (app, grensesnitt, skjerm, dashbord, tabell, skjema, innstillinger) in the approved Sanna UI style, in Lovable or any React and shadcn/ui codebase. Use whenever anyone asks for a Sanna app screen, internal tool, app shell, settings page, form, table, board or dashboard, or a visual review of one. Geist, warm paper, flat espresso buttons, restrained orange, compact data. Not for decks, documents, emails or social posts. Needs no other skill."
---

# Sanna interface

Version 1.0 · 4 November 2026. Font paths are relative to this skill's folder.

Three tiers decide what you may change. **Fixed** (the tokens, Geist, sentence case, zero letter spacing, flat buttons, the official artwork) makes a screen recognizably Sanna, so it never varies. **System** (type sizes, density, the shell, controls, and states) keeps Sanna's tools consistent with each other, so break a default only with intent. **Free** (what the screen shows, its layout, and its hierarchy) is your job, because the product decides it, not a template.

## Scope and inputs

Apply Sanna's visual language to the actual product requested, not a copy of the hiring CRM. Use the user's brief and existing screens, tokens, and components when available; no additional inputs are required. Ask only for missing assets or decisions that cannot reasonably be inferred.

This skill runs in Lovable, in coding agents, and in the Claude app. The design rules are the same everywhere; where a step depends on tooling, use what the environment offers. With no project to work in, build one HTML file with these tokens in `:root` and skip the registry steps. Write interface copy in the language of the request unless the product already uses another.

Treat these as the approved, refined Sanna app conventions. Do not reintroduce obsolete Sanna treatments such as Unbounded, uppercase labels, or stamped/raised buttons, even if old stylesheets or design references contain them. Respect explicit project-specific requirements and newer user decisions.

Keep hiring data, CRM navigation, pipeline stages, notification recipients, permissions, and database rules out of unrelated projects. A UI styling request does not authorize changes to business logic.

## Visual character

- Follow the Sanna website's brand character with the clarity and hierarchy of a good settings screen: quiet, light, legible, compact, and practical.
- Keep the canvas predominantly light paper. Use espresso for ink and primary actions, not large brown panels. White surfaces, warm dividers, and restrained semantic color provide contrast.
- Avoid generic purple-gradient app styling, decorative glow, gradient orbs, and ornamental dashboard cards. Make the usable product the first screen rather than inserting a marketing page.
- Use the official Sanna artwork in **Logo artwork** below; do not invent a replacement. Place it by surface. Remove template icons and use the official tile as the favicon, because a tab can be any color and a bare glyph would vanish on a dark one. In an app shell, use a flat 24px tile (`primary` fill, 6px corners, 14px glyph in `primary-foreground`) beside two stacked lines: the product name as a title and Sanna as a subtitle. Align the tile's left edge with the navigation icons below it. Keep the full logo, with no tile, for sign-in pages. On photos, colored surfaces, or inside text, use the bare glyph. An app-specific favicon tint is a separate project decision, not an org-wide default.

## Foundation tokens

Define colors centrally as semantic CSS variables and expose them through the project's theme. Keep literal colors out of page and feature code.

- **Tailwind v4:** set values in `:root`, and add each new name to `@theme inline` as `--color-x: var(--x)`, or no utility exists.
- **Tailwind v3:** variables hold HSL channels (`45 40% 98%`), never hex, and new names go in `theme.extend.colors`.
- **shadcn names:** `control-border` is `--input`. `--destructive` is `#a3212b` with `--destructive-foreground` `#ffffff`. Card, popover, secondary, and accent `*-foreground` equal `foreground`. `--sidebar` equals `background`, and other `--sidebar-*` follow their namesakes. `--chart-1` is `brand-text` and `--chart-2` is `brand-green`.
- **Remove legacy values:** hard-offset `--shadow-*`, non-zero tracking, Unbounded, and shadows or translation in Button variants. If the project is light only, delete the template's `.dark` block.

| Role | Approved light value | Use |
| --- | --- | --- |
| `background` | `#fcfbf8` | Main paper canvas and sidebar |
| `background-secondary` | `#f7f5f0` | Subtle secondary surface |
| `foreground` | `#2f1602` | Main text |
| `card`, `popover`, `input-background` | `#ffffff` | Framed items, menus, fields |
| `primary` | `#3a210c` | Flat primary buttons and emphasis |
| `primary-hover` | `#4d3019` | Hover on primary buttons |
| `primary-foreground` | `#fbf8f0` | Text on primary buttons |
| `secondary` | `#f4f1ea` | Secondary controls |
| `muted` | `#f3f0e9` | Quiet surfaces |
| `muted-hover` | `#e9e4da` | Hover on surfaces that are already `muted` |
| `muted-foreground` | `#6b5c51` | Supporting text |
| `accent` | `#f1ede5` | Selected navigation, with foreground text |
| `border` | `#e3ded4` | Soft warm dividers and outline buttons, whose label already identifies them |
| `control-border` | `#9a8d7c` | Inputs, selects, and the off state of switches (3.2:1 on white) |
| `ring` | `#3a210c` | Visible keyboard focus |
| `brand` | `#ff692e` | Sparse Sanna orange fills, dots, and icons |
| `brand-text` | `#c2430f` | Orange text and the first chart series |
| `brand-green` | `#9eab29` | Second accent: status dots and the second chart series, never text |

`brand`, `brand-text`, and `brand-green` are the values live on sanna.no. `brand` is 2.8:1 on paper and 2.9:1 under white text, so never use it for text or for a filled button with white text. Text on a `brand` fill is `foreground`.

Use these status tokens. Success and warning reuse the sanna.no accents, and every pair reaches at least 4.5:1. Choose by meaning: a healthy or neutral state, such as "scheduled", uses the plain Badge, with a `muted` fill and `foreground` text.

| Token | Background | `-foreground` (text) | `-dot` |
| --- | --- | --- | --- |
| `success` | `#eff0db` | `#5d6611` | `#9eab29` |
| `warning` | `#fcefe8` | `#c2430f` | `#ff692e` |
| `danger` | `#fbe7e7` | `#a3212b` | `#a3212b` |
| `info` | `#e6f0f6` | `#2d5f85` | `#2d5f85` |

In charts, use `brand-text` for the first series and `brand-green` for the second, and draw the second as a dashed line. `brand-green` is 2.4:1 on paper, so label every series directly and offer a table view.

Use foreground ink on pale secondary surfaces. Status hues must communicate meaning rather than recolor the whole app. Check contrast rather than assuming brand orange works for small text or filled buttons.

Default to the light theme. If a project requires dark mode, supply semantic dark counterparts and verify every state; do not reuse light-only values inside components.

## Typography and geometry

- Use **Geist** for interface text. Reserve **Geist Mono** for genuinely code-like data. Do not use Unbounded, Inter, or Poppins as the Sanna UI font.
- Load Geist once, in weights 400 to 600, with `ui-sans-serif, system-ui, sans-serif` as the fallback. Never use a remote CSS `@import`, because it blocks rendering; importing an installed package is fine.
  - **Next:** `geist/font/sans`, with `--font-sans: var(--font-geist-sans)`.
  - **Vite, TanStack, Lovable:** `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. Their families are `"Geist Variable"` and `"Geist Mono Variable"`; `"Geist"` silently falls back. A Google Fonts `<link>` already in the head may stay.
  - **Standalone HTML:** a Google Fonts `<link>` in the head. The Claude app blocks `fonts.gstatic.com`, so there embed `assets/fonts/Geist-latin.woff2` and `assets/fonts/Geist-latin-ext.woff2` from this skill's folder as `@font-face` data URIs. If you can't, say that Geist isn't embedded.
- Use sentence case. Never apply uppercase styling or turn headings, group labels, badges, or table headers into all-caps text. Preserve genuine acronyms and user-entered names.
- Keep letter spacing at zero. Do not copy negative tracking from legacy CRM styles.
- Use fixed, readable type sizes: approximately 22px medium page titles, 16px semibold section headings, 14px controls/body, and 12px secondary metadata. These are starting scales, not a requirement to shrink content to fit.
- Use a consistent 4px spacing rhythm and the density values below. Align labels, fields, section edges, and action rows to shared grid tracks.
- Use the page title size for stat figures, not a larger display size.
- Keep cards and controls modestly rounded, generally 6–8px unless an existing approved component requires otherwise. Status badges may be pills. Do not wrap whole sections in floating cards or nest decorative cards.

## Density

Keep interfaces compact. Tighten spacing, never type: text stays at the sizes above. Set sizes once in the shared primitives, not screen by screen.

| Element | Value |
| --- | --- |
| Buttons, inputs, and selects | 32px tall, 12px side padding |
| Icon buttons | 28px |
| Navigation items and menu rows | 32px and 28px |
| Top bar | 48px |
| Table header and rows | 36px and 44px, 12px cell padding |
| Page padding | 32px top and 24px sides; 24px top and 16px sides on phones |
| Between page sections | 16px, or 16px on each side of a divider |
| Within a group | 8–12px; 4px from label to field |
| Board cards and other small cards | 8px top and bottom, 12px sides |
| Dialogs and side panels | 16px padding |

On touch screens (`pointer: coarse`), make controls, navigation items, and menu rows 40px tall, and set input text to 16px so iOS does not zoom in. That is the only exception to the type sizes.

If an existing product has a consistent density of its own, keep it unless asked to change it.

## Shell and page hierarchy

- For multi-section internal tools, use a familiar sidebar and a restrained top bar with route-derived breadcrumbs. Below 960px, the sidebar becomes a drawer opened from a menu button in the top bar. Keep page titles, descriptions, optional metadata, and actions in one shared page-header pattern.
- Use at most one prominent filled action per page or action group; keep secondary actions outline or ghost. Put the main action in a predictable place, not scattered across multiple sections.
- Make settings a grouped navigation plus an unframed content area with clear headings and dividers, rather than a grid of unrelated cards.
- Keep navigation group headings plain text with consistent alignment and typography: no pills or colored dots around team titles. If team or project identity matters, use subtle stable colors on relevant item tags, not on the headings themselves.
- Choose navigation labels and the home view for the new product. Do not hard-code Pipeline, Today, People, Teams, or hiring-role navigation into non-CRM apps.
- When related views share a selected scope, show it once, keep it consistent across navigation, and avoid duplicating the same scope in every title and toolbar.

## Controls and states

- Use the project's shared Button, Select, Badge, dialog, and form components. Extend semantic variants rather than styling each screen independently or overwriting existing UI primitives with an installer. If a primitive is missing, add the stock shadcn/ui one instead of hand-writing it.
- Make primary buttons flat espresso: no 3D lip, stamp shadow, inset shine, glow, or press-down translation. Use subtle color changes and clear focus outlines. Hover changes the background to `muted`, or to `muted-hover` on a surface that is already `muted`. Selection adds `accent` with foreground text, with no change in font weight. The focus outline is 2px `ring` with a 2px offset, or set just inside the edge on fields. Reserve soft elevation for overlays when needed.
- Use light/tinted Badge variants for statuses and counts. Always include a readable label; color alone is insufficient.
- Use familiar icons for tool actions and provide accessible names and tooltips. Use text or icon-plus-text for clear commands. Use switches for binary settings, selects for option sets, and tabs for views.
- Use an accessible confirmation dialog for destructive or consequential actions, never `window.confirm`. Keep confirmations consistent across the app. An action with a visible Undo needs no dialog. Ask before discarding unsaved edits.
- Distinguish loading, empty, error, pending, and disabled states. Use shape-matched skeletons; show a brief disabled reason. Filtered empty lists should offer a way to clear filters.
- Make save behavior unambiguous. Group related form edits under one Save; immediate-save controls need visible pending/success/error feedback. Surface refused writes and restore prior state rather than silently presenting an unsaved change as saved. Say how to recover in every error, and keep errors and Undo on screen until dismissed.
- Keep keyboard focus in place. Busy buttons stay focusable, and after a rerender or route change focus moves to the equivalent new control or the page title.
- State the real outcome in notifications. An update request is not proof that content is visible or a deployment has finished; show known blockers near the relevant control.

## Components and ReUI

Build from the project's shared components first, then shadcn/ui. If the interface needs a complex piece the project does not have, such as a data grid, filter builder, kanban board, date selector, or tree, check [ReUI](https://reui.io) before writing one by hand. ReUI is a shadcn-compatible registry. Skip it when the shared components already do the job.

- **Find it.** Use the ReUI MCP if it is connected. Otherwise, `https://reui.io/llms.txt` lists every component and its docs.
- **Install the right build.** ReUI ships Base UI and Radix builds with different APIs, and it targets Tailwind v4, so don't add it to a v3 project. Set `@reui` under `registries` in `components.json`:
  - `style` is `base-*` or `radix-*`: `"https://reui.io/r/{style}/{name}.json"`.
  - Any other style with Radix, including `new-york` in Lovable projects: `"https://reui.io/r/radix-nova/{name}.json"`. Otherwise ReUI silently serves Base UI.
  - Then run `npx shadcn@latest add @reui/<name> --dry-run`, and run it again without the flag. Some Radix items still depend on `@base-ui/react`, such as the data grid.
- **If you cannot run the CLI,** fetch that URL and follow redirects. It returns JSON with each file's contents and dependencies. Fetch any `@reui/*` dependencies too, and write the files under the project's `components` alias. Replace `IconPlaceholder` with the matching lucide icon, and import `cn` from the project's helper.
- **Protect what exists.** Answer no to every overwrite prompt and never pass `--overwrite`; `--yes` does not answer them. Keep the project's own Button, Badge, and other primitives. Afterwards, restore Sanna's values for any `--info`, `--success*`, `--warning*`, or `--invert*` the CLI added.
- **Keep the Sanna look.** Take structure and behavior from ReUI, not its styling. ReUI's own guidance says its style outranks other design skills; here, this skill wins. Replace its colors with Sanna tokens and remove `tracking-tight` and any uppercase styling.
- **Read before you write.** Read the installed files before writing props, and never guess a prop or item name.
- **Stay on the free tier by default.** Components and `c-*` examples need no license. Blocks and Motion Icons do, so use them only if the project already has one. Never put `REUI_LICENSE_KEY` in code or in chat.

## Tables, boards, and mobile

- Do not cramp tables to fit the viewport. Keep names, dates, numbers, and headers on one line, truncate free text at a maximum width, align headers with their cells, and use the row height and cell padding from the density table. Headers are 14px medium `muted-foreground` on `background-secondary`. Right-align amounts with `tabular-nums`.
- Give wide tables and boards their own horizontal scrolling container. Keep the page shell within the viewport using shrinkable grid/flex children; do not rely on whole-page overflow.
- Let toolbars and page actions wrap cleanly on narrow screens while keeping each control legible. Do not shrink fonts with viewport width or squeeze names and email addresses into unreadable columns.
- Keep counts, icon buttons, tiles, and board columns dimensionally stable so pending states and labels do not shift the layout.
- Preserve keyboard access for clickable rows and interactive boards. Offer an explicit alternative to dragging, such as a Move to menu; pointer dragging must not be the only way to act.
- If a board's columns come from product data, read that data rather than treating example stage names as design constants.

## Review before delivery

- If you can't render, say which review steps you didn't run. Check a real desktop and phone-sized screen: readable text, aligned headers, no incoherent overlaps, no page-wide horizontal spill, and internal scrolling where needed.
- Exercise the central interaction through the UI, including save/read-back and error handling when relevant. Do not claim an authenticated flow was verified from a signed-out screen.
- Check keyboard focus, accessible control names, contrast, and reduced-motion behavior.
- Scan for uppercase styling, non-Geist fonts, hardcoded feature colors, heavy brown surfaces, excessive orange, raised/glowing buttons, cramped table cells, and spacing looser than the density table.
- Keep app-specific titles and page metadata, and verify that the official logo/favicon renders without stale template branding.

## Logo artwork

The glyph and wordmark use `currentColor`. Do not redraw, recolor by hand, or stretch any of this artwork.

Glyph:

```html
<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M 11.667 0 C 12.178 0 12.596 0.411 12.558 0.917 C 12.457 2.22 12.146 3.499 11.634 4.705 C 11.403 5.249 11.132 5.776 10.825 6.282 C 10.472 6.86 10.296 7.15 10.402 7.336 C 10.508 7.523 10.833 7.523 11.483 7.523 L 19.074 7.523 C 19.49 7.523 19.841 7.794 19.958 8.168 C 19.985 8.254 20 8.345 20 8.44 L 20 11.472 C 20 11.978 19.584 12.383 19.076 12.444 C 15.566 12.866 12.8 15.607 12.374 19.085 C 12.313 19.588 11.904 20 11.393 20 L 8.333 20 C 7.822 20 7.404 19.589 7.441 19.083 C 7.587 17.12 8.2 15.218 9.23 13.534 C 9.584 12.956 9.76 12.667 9.654 12.48 C 9.548 12.294 9.223 12.294 8.573 12.294 L 0.926 12.294 C 0.415 12.294 0 11.883 0 11.376 L 0 8.417 C 0 7.91 0.416 7.505 0.924 7.445 C 1.616 7.363 2.294 7.189 2.94 6.928 C 3.869 6.553 4.716 6.001 5.432 5.303 C 6.143 4.609 6.709 3.782 7.097 2.87 C 7.362 2.245 7.539 1.587 7.624 0.915 C 7.687 0.412 8.096 0 8.607 0 L 11.667 0 Z"/></svg>
```

Wordmark, set beside the glyph with a 10px gap, 12px tall next to a 20px glyph:

```html
<svg width="70" height="12" viewBox="0 0 69.998 12.013" role="img" aria-label="Sanna"><path fill="currentColor" d="M 0 7.988 L 3.103 7.988 C 3.154 8.326 3.303 8.623 3.549 8.879 C 3.804 9.125 4.148 9.314 4.578 9.448 C 5.008 9.581 5.515 9.647 6.099 9.647 C 6.908 9.647 7.548 9.54 8.019 9.325 C 8.49 9.11 8.726 8.797 8.726 8.388 C 8.726 8.08 8.587 7.839 8.311 7.666 C 8.044 7.491 7.538 7.363 6.79 7.282 L 4.609 7.067 C 3.042 6.923 1.905 6.57 1.198 6.007 C 0.502 5.433 0.154 4.655 0.154 3.672 C 0.154 2.883 0.379 2.217 0.83 1.674 C 1.29 1.121 1.936 0.707 2.765 0.43 C 3.605 0.143 4.588 0 5.715 0 C 6.811 0 7.784 0.158 8.633 0.476 C 9.483 0.783 10.16 1.224 10.661 1.797 C 11.163 2.36 11.44 3.021 11.491 3.779 L 8.403 3.779 C 8.362 3.492 8.224 3.246 7.988 3.042 C 7.763 2.827 7.451 2.662 7.051 2.55 C 6.662 2.427 6.196 2.366 5.653 2.366 C 4.906 2.366 4.311 2.468 3.871 2.673 C 3.441 2.877 3.226 3.169 3.226 3.549 C 3.226 3.835 3.354 4.066 3.61 4.24 C 3.866 4.404 4.332 4.527 5.008 4.609 L 7.343 4.839 C 8.429 4.951 9.294 5.136 9.939 5.392 C 10.595 5.638 11.066 5.981 11.353 6.421 C 11.64 6.851 11.783 7.394 11.783 8.05 C 11.783 8.838 11.542 9.535 11.061 10.139 C 10.59 10.733 9.924 11.194 9.064 11.521 C 8.203 11.849 7.195 12.013 6.037 12.013 C 4.86 12.013 3.82 11.849 2.919 11.521 C 2.028 11.184 1.326 10.712 0.814 10.108 C 0.31 9.514 0.023 8.767 0 7.988 Z M 14.852 9.494 L 14.852 7.051 L 22.809 7.051 L 22.809 9.494 Z M 20.874 0.246 L 26.158 11.767 L 22.917 11.767 L 18.446 1.536 L 19.337 1.536 L 14.868 11.767 L 11.626 11.767 L 16.895 0.246 L 20.874 0.246 Z M 37.805 9.663 L 36.853 9.847 L 36.853 0.246 L 39.802 0.246 L 39.802 11.767 L 35.977 11.767 L 29.141 2.166 L 30.078 1.997 L 30.078 11.767 L 27.129 11.767 L 27.129 0.246 L 31.077 0.246 Z M 52.504 9.663 L 51.551 9.847 L 51.551 0.246 L 54.501 0.246 L 54.501 11.767 L 50.676 11.767 L 43.84 2.166 L 44.777 1.997 L 44.777 11.767 L 41.827 11.767 L 41.827 0.246 L 45.775 0.246 Z M 58.691 9.494 L 58.691 7.051 L 66.649 7.051 L 66.649 9.494 Z M 64.713 0.246 L 69.998 11.767 L 66.756 11.767 L 62.286 1.536 L 63.177 1.536 L 58.707 11.767 L 55.465 11.767 L 60.735 0.246 Z"/></svg>
```

Favicon, saved as `favicon.svg`. It is the same tile as sanna.no and switches itself for dark browser tabs:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>
.t{fill:#573c25}.h{fill:#fff;fill-opacity:.16}.s0{stop-color:#573c25}.s1{stop-color:#3a210c}.b{fill:#fbf8f0}
@media (prefers-color-scheme:dark){.t{fill:#fffdf9}.h{fill-opacity:1}.s0{stop-color:#fffdf9}.s1{stop-color:#f1ebdf}.b{fill:#2f1602}}
</style><defs><path id="p" d="M32.00 16.00L32.00 19.63L31.99 20.79L31.98 21.63L31.97 22.32L31.95 22.91L31.93 23.43L31.91 23.89L31.88 24.32L31.84 24.72L31.81 25.09L31.77 25.43L31.72 25.76L31.67 26.06L31.62 26.35L31.56 26.63L31.50 26.90L31.44 27.15L31.37 27.39L31.29 27.62L31.22 27.84L31.13 28.06L31.05 28.26L30.96 28.46L30.86 28.65L30.76 28.83L30.66 29.01L30.55 29.17L30.43 29.34L30.32 29.49L30.19 29.64L30.06 29.79L29.93 29.93L29.79 30.06L29.64 30.19L29.49 30.32L29.34 30.43L29.17 30.55L29.01 30.66L28.83 30.76L28.65 30.86L28.46 30.96L28.26 31.05L28.06 31.13L27.84 31.22L27.62 31.29L27.39 31.37L27.15 31.44L26.90 31.50L26.63 31.56L26.35 31.62L26.06 31.67L25.76 31.72L25.43 31.77L25.09 31.81L24.72 31.84L24.32 31.88L23.89 31.91L23.43 31.93L22.91 31.95L22.32 31.97L21.63 31.98L20.79 31.99L19.63 32.00L16.00 32.00L12.37 32.00L11.21 31.99L10.37 31.98L9.68 31.97L9.09 31.95L8.57 31.93L8.11 31.91L7.68 31.88L7.28 31.84L6.91 31.81L6.57 31.77L6.24 31.72L5.94 31.67L5.65 31.62L5.37 31.56L5.10 31.50L4.85 31.44L4.61 31.37L4.38 31.29L4.16 31.22L3.94 31.13L3.74 31.05L3.54 30.96L3.35 30.86L3.17 30.76L2.99 30.66L2.83 30.55L2.66 30.43L2.51 30.32L2.36 30.19L2.21 30.06L2.07 29.93L1.94 29.79L1.81 29.64L1.68 29.49L1.57 29.34L1.45 29.17L1.34 29.01L1.24 28.83L1.14 28.65L1.04 28.46L0.95 28.26L0.87 28.06L0.78 27.84L0.71 27.62L0.63 27.39L0.56 27.15L0.50 26.90L0.44 26.63L0.38 26.35L0.33 26.06L0.28 25.76L0.23 25.43L0.19 25.09L0.16 24.72L0.12 24.32L0.09 23.89L0.07 23.43L0.05 22.91L0.03 22.32L0.02 21.63L0.01 20.79L0.00 19.63L0.00 16.00L0.00 12.37L0.01 11.21L0.02 10.37L0.03 9.68L0.05 9.09L0.07 8.57L0.09 8.11L0.12 7.68L0.16 7.28L0.19 6.91L0.23 6.57L0.28 6.24L0.33 5.94L0.38 5.65L0.44 5.37L0.50 5.10L0.56 4.85L0.63 4.61L0.71 4.38L0.78 4.16L0.87 3.94L0.95 3.74L1.04 3.54L1.14 3.35L1.24 3.17L1.34 2.99L1.45 2.83L1.57 2.66L1.68 2.51L1.81 2.36L1.94 2.21L2.07 2.07L2.21 1.94L2.36 1.81L2.51 1.68L2.66 1.57L2.83 1.45L2.99 1.34L3.17 1.24L3.35 1.14L3.54 1.04L3.74 0.95L3.94 0.87L4.16 0.78L4.38 0.71L4.61 0.63L4.85 0.56L5.10 0.50L5.37 0.44L5.65 0.38L5.94 0.33L6.24 0.28L6.57 0.23L6.91 0.19L7.28 0.16L7.68 0.12L8.11 0.09L8.57 0.07L9.09 0.05L9.68 0.03L10.37 0.02L11.21 0.01L12.37 0.00L16.00 0.00L19.63 0.00L20.79 0.01L21.63 0.02L22.32 0.03L22.91 0.05L23.43 0.07L23.89 0.09L24.32 0.12L24.72 0.16L25.09 0.19L25.43 0.23L25.76 0.28L26.06 0.33L26.35 0.38L26.63 0.44L26.90 0.50L27.15 0.56L27.39 0.63L27.62 0.71L27.84 0.78L28.06 0.87L28.26 0.95L28.46 1.04L28.65 1.14L28.83 1.24L29.01 1.34L29.17 1.45L29.34 1.57L29.49 1.68L29.64 1.81L29.79 1.94L29.93 2.07L30.06 2.21L30.19 2.36L30.32 2.51L30.43 2.66L30.55 2.83L30.66 2.99L30.76 3.17L30.86 3.35L30.96 3.54L31.05 3.74L31.13 3.94L31.22 4.16L31.29 4.38L31.37 4.61L31.44 4.85L31.50 5.10L31.56 5.37L31.62 5.65L31.67 5.94L31.72 6.24L31.77 6.57L31.81 6.91L31.84 7.28L31.88 7.68L31.91 8.11L31.93 8.57L31.95 9.09L31.97 9.68L31.98 10.37L31.99 11.21L32.00 12.37Z"/><linearGradient id="g" x2="0" y2="1"><stop class="s0"/><stop offset="1" class="s1"/></linearGradient><clipPath id="c"><use href="#p"/></clipPath></defs>
<g clip-path="url(#c)"><rect class="t" width="32" height="32"/><rect class="h" width="32" height="32"/><use href="#p" fill="url(#g)" transform="translate(0 .9)"/></g>
<path class="b" transform="translate(7.0 7.0) scale(0.9)" d="M 11.667 0 C 12.178 0 12.596 0.411 12.558 0.917 C 12.457 2.22 12.146 3.499 11.634 4.705 C 11.403 5.249 11.132 5.776 10.825 6.282 C 10.472 6.86 10.296 7.15 10.402 7.336 C 10.508 7.523 10.833 7.523 11.483 7.523 L 19.074 7.523 C 19.49 7.523 19.841 7.794 19.958 8.168 C 19.985 8.254 20 8.345 20 8.44 L 20 11.472 C 20 11.978 19.584 12.383 19.076 12.444 C 15.566 12.866 12.8 15.607 12.374 19.085 C 12.313 19.588 11.904 20 11.393 20 L 8.333 20 C 7.822 20 7.404 19.589 7.441 19.083 C 7.587 17.12 8.2 15.218 9.23 13.534 C 9.584 12.956 9.76 12.667 9.654 12.48 C 9.548 12.294 9.223 12.294 8.573 12.294 L 0.926 12.294 C 0.415 12.294 0 11.883 0 11.376 L 0 8.417 C 0 7.91 0.416 7.505 0.924 7.445 C 1.616 7.363 2.294 7.189 2.94 6.928 C 3.869 6.553 4.716 6.001 5.432 5.303 C 6.143 4.609 6.709 3.782 7.097 2.87 C 7.362 2.245 7.539 1.587 7.624 0.915 C 7.687 0.412 8.096 0 8.607 0 L 11.667 0 Z"/></svg>
```
