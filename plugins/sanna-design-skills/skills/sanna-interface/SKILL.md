---
name: sanna-interface
description: "Designs and updates Sanna web apps and internal tools (app, grensesnitt, skjerm, dashbord, tabell, skjema, innstillinger) in the Sanna design system, in Lovable or any React and shadcn/ui codebase. Use whenever anyone asks for a Sanna app screen, internal tool, app shell, settings page, form, table, board or dashboard, or a visual review of one. Geist, warm sand paper, lit espresso buttons, flat white fields, orange for what is chosen, colored tags and tiles, compact data. Not for decks, documents, emails or social posts. Needs no other skill."
---

# Sanna interface

Version 2.0 · 12 November 2026. Font paths are relative to this skill's folder.

This is the Sanna design system for app screens: ReUI and shadcn/ui components as they ship, Sanna's tokens, and one surface stylesheet that gives every part its Sanna look. Three tiers decide what you may change. **Fixed** (the tokens, the surface classes, Geist, sentence case, the official artwork) makes a screen recognizably Sanna, so it never varies. **System** (type sizes, density, the shell, controls, and states) keeps Sanna's tools consistent with each other, so break a default only with intent. **Free** (what the screen shows, its layout, and its hierarchy) is your job, because the product decides it, not a template.

The five things that go wrong most, so check them first:

1. **A button with no face.** Every default, secondary, outline, and destructive button has the lit face, links styled as buttons included. A flat one beside lit ones is a bug.
2. **A joined control drawn as two objects.** Parts that touch (a stepper's arrows and its select, a filter chip's segments) share one face, one edge, and one height.
3. **A menu that sits wrong.** Every menu opens below its trigger, aligned to the trigger's left edge, with a 4px inset around 28px rows.
4. **Two surfaces in one tone.** The sidebar is the darker sand and the page is paper; cards on the page are white.
5. **Grey where a tone belongs.** Tags, avatars, and icon tiles are colored; nothing with a meaning or an identity is neutral grey.

## Scope and inputs

Apply Sanna's visual language to the actual product requested, not a copy of another Sanna tool. Use the user's brief and existing screens, tokens, and components when available; no additional inputs are required. Ask only for missing assets or decisions that cannot reasonably be inferred.

This skill runs in Lovable, in coding agents, and in the Claude app. The design rules are the same everywhere; where a step depends on tooling, use what the environment offers. With no project to work in, build one HTML file with the two CSS blocks below, skip the registry steps, and draw the parts by hand as **Parts without a library** describes; the favicon goes in as a data URI. Write interface copy in the language of the request unless the product already uses another.

A project built on version 1 of this skill (hex tokens, flat buttons) is updated, not left as it is: replace its tokens with the block below, add the surface classes, and put them on the shared components. Old names map as follows: `control-border` is `--input`, `danger*` is `destructive*`, a status `-dot` is the plain status name, and `input-background` is `--card`. Do not reintroduce obsolete Sanna treatments such as Unbounded, uppercase labels, or the stamped button (a hard-offset shadow, a lip, a press that shifts the button down), even if old stylesheets contain them. Respect explicit project-specific requirements and newer user decisions.

Keep one product's data, navigation, stages, permissions, and database rules out of unrelated projects. A UI styling request does not authorize changes to business logic.

## Visual character

- Quiet, light, legible, compact, and practical: the clarity of a good settings screen in the Sanna website's warmth.
- **One neutral, sand.** The page, the lines, and the text are steps of one warm hue, from paper to espresso ink. There is no cool grey anywhere.
- **Volume says what you can press.** What acts (a button, a checkbox, a switch, a toggle) is lit from above: a slight gradient, a 1px highlight along the top, a soft contact shadow, its own 1px edge. What holds a value (an input, a select, a date trigger) is the opposite: flat white with a quiet edge. Never light a field, and never flatten a button.
- **Orange means chosen or filled.** A checked box, a selected radio, an active step, a switch that is on, a slider's range, a progress bar. Primary buttons are espresso, not orange.
- **Tones give identity and meaning.** Tags, avatars, and icon tiles wear one of six hues as a tint, an edge, and dark text.
- Avoid generic purple-gradient app styling, decorative glow, gradient orbs, and ornamental dashboard cards. Make the usable product the first screen rather than inserting a marketing page.
- Use the official Sanna artwork in **Logo artwork** below; do not invent a replacement. Place it by surface. Remove template icons and use the official tile as the favicon, because a tab can be any color and a bare glyph would vanish on a dark one. In an app shell, use a flat 24px tile (`primary` fill, 6px corners, 14px glyph in `primary-foreground`) beside two stacked lines: the product name as a title and Sanna as a subtitle. Align the tile's left edge with the navigation icons below it. Keep the full logo, with no tile, for sign-in pages. On photos, colored surfaces, or inside text, use the bare glyph.

## Foundation tokens

Put this block in the global stylesheet as it is. The first part is the ramps; the second is the roles, which is all that components and pages may use. Keep literal colors and ramp steps (`--sand-300`) out of page and feature code.

```css
:root {
  /* Ramps, in OKLCH, all inside sRGB. Only the roles below point at these. */
  --sand-25: oklch(0.994 0.003 62); --sand-50: oklch(0.997 0.001 62); --sand-100: oklch(0.968 0.008 62);
  --sand-125: oklch(0.956 0.009 62); --sand-150: oklch(0.95 0.01 62); --sand-200: oklch(0.932 0.012 62);
  --sand-300: oklch(0.878 0.016 62); --sand-400: oklch(0.826 0.018 62); --sand-700: oklch(0.44 0.028 62);
  --sand-850: oklch(0.275 0.045 62); --sand-900: oklch(0.243 0.039 62); --sand-925: oklch(0.191 0.033 62);
  --sand-950: oklch(0.169 0.035 62); --sand-975: oklch(0.147 0.025 62);
  --orange-100: oklch(0.88 0.063 40); --orange-300: oklch(0.78 0.119 40); --orange-400: oklch(0.74 0.163 40);
  --orange-450: oklch(0.727 0.174 40); --orange-500: oklch(0.7014 0.1958 39.9); --orange-550: oklch(0.668 0.197 40);
  --orange-600: oklch(0.64 0.193 40); --orange-700: oklch(0.58 0.182 40); --orange-750: oklch(0.556 0.174 40);
  --orange-800: oklch(0.518 0.162 40); --orange-900: oklch(0.34 0.095 40);
  --moss-100: oklch(0.88 0.085 140); --moss-300: oklch(0.78 0.13 140); --moss-600: oklch(0.6 0.169 140); --moss-900: oklch(0.34 0.098 140);
  --ink-blue-100: oklch(0.88 0.057 250); --ink-blue-300: oklch(0.78 0.104 250); --ink-blue-600: oklch(0.6 0.148 250); --ink-blue-900: oklch(0.34 0.086 250);
  --saffron-100: oklch(0.9 0.085 80); --saffron-300: oklch(0.82 0.13 80); --saffron-400: oklch(0.78 0.141 80); --saffron-900: oklch(0.34 0.063 80);
  --brick-100: oklch(0.88 0.06 22); --brick-300: oklch(0.78 0.115 22); --brick-600: oklch(0.6 0.19 22); --brick-900: oklch(0.34 0.122 22);
  --plum-100: oklch(0.88 0.085 330); --plum-300: oklch(0.78 0.13 330); --plum-600: oklch(0.6 0.19 330); --plum-900: oklch(0.34 0.138 330);
  --rose-100: oklch(0.88 0.065 0); --rose-300: oklch(0.78 0.126 0); --rose-600: oklch(0.6 0.19 0); --rose-900: oklch(0.34 0.123 0);

  /* Roles. */
  --background: var(--sand-25); --background-secondary: var(--sand-150); --foreground: var(--sand-950);
  --card: oklch(1 0 0); --card-foreground: var(--sand-950); --popover: oklch(1 0 0); --popover-foreground: var(--sand-950);
  --primary: var(--sand-925); --primary-hover: var(--sand-900); --primary-foreground: oklch(0.979 0.011 62);
  --secondary: var(--sand-150); --secondary-foreground: var(--sand-950);
  --muted: var(--sand-150); --muted-hover: var(--sand-200); --muted-foreground: var(--sand-700);
  --accent: var(--sand-200); --accent-foreground: var(--sand-950);
  --border: var(--sand-300); --input: var(--sand-400); --ring: var(--sand-925);
  --invert: var(--sand-925); --invert-foreground: oklch(0.979 0.011 62); --radius: 0.5rem;
  /* The lit face: its two gradient stops and its edge. */
  --face-top: var(--sand-50); --face-bottom: var(--sand-100); --face-key-bottom: var(--sand-125); --face-disabled: var(--sand-125);
  --primary-face-top: var(--sand-850); --primary-face-bottom: var(--sand-925); --primary-edge: var(--sand-975);
  /* Orange. `brand` is #ff692e, for fills with nothing to read on them. `brand-strong` carries a white mark (4.7:1). */
  --brand: var(--orange-500); --brand-strong: var(--orange-700); --brand-strong-top: var(--orange-600);
  --brand-strong-bottom: var(--orange-750); --brand-strong-edge: var(--orange-800); --brand-text: var(--orange-750);
  --brand-tint: var(--orange-100); --brand-edge: var(--orange-300); --brand-deep: var(--orange-900); --brand-green: var(--moss-600);
  /* Status. The plain name is a fill, -tint sits behind a tag, -edge goes around it, -foreground is the text on the tint. */
  --success: var(--moss-600); --success-tint: var(--moss-100); --success-edge: var(--moss-300); --success-foreground: var(--moss-900);
  --info: var(--ink-blue-600); --info-tint: var(--ink-blue-100); --info-edge: var(--ink-blue-300); --info-foreground: var(--ink-blue-900);
  --warning: var(--saffron-400); --warning-tint: var(--saffron-100); --warning-edge: var(--saffron-300); --warning-foreground: var(--saffron-900);
  --destructive: var(--brick-600); --destructive-tint: var(--brick-100); --destructive-edge: var(--brick-300); --destructive-foreground: var(--brick-900);
  /* Category hues and the sand tone for a tag or a count with no meaning of its own. */
  --chart-4-tint: var(--plum-100); --chart-4-edge: var(--plum-300); --chart-4-deep: var(--plum-900);
  --chart-5-tint: var(--rose-100); --chart-5-edge: var(--rose-300); --chart-5-deep: var(--rose-900);
  --neutral-tint: oklch(0.91 0.03 62); --neutral-edge: oklch(0.82 0.04 62);
  --chart-1: var(--orange-500); --chart-2: var(--moss-600); --chart-3: var(--ink-blue-600); --chart-4: var(--plum-600); --chart-5: var(--rose-600);
  /* The sidebar is the darker sand, so the page beside it reads as a sheet lying on it. */
  --sidebar: var(--background-secondary); --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary); --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--sand-300); --sidebar-accent-foreground: var(--accent-foreground);
  --sidebar-border: var(--border); --sidebar-ring: var(--ring);
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
}
```

- **Tailwind v4:** every name the template's `@theme inline` does not already map needs a line there, as `--color-x: var(--x)`, or no utility exists. That is every name above except the ramps and the `--face-*`, `--primary-face-*`, `--primary-edge`, and `--brand-strong-*` parts, which only the surface classes read.
- **Tailwind v3:** variables hold HSL channels, so convert each role with a tool, never by eye, and add new names to `theme.extend.colors`.
- **A status `-foreground` is dark text for the tint**, not text on the solid fill. `bg-destructive text-destructive-foreground` is unreadable; the tinted pair is `-tint` with `-foreground`. A solid status fill is for dots, bars, and marks.
- **Remove legacy values:** hard-offset `--shadow-*`, non-zero tracking, Unbounded, and translation in Button variants. If the project is light only, delete the template's `.dark` block. The system has no dark set; if a project requires dark mode, supply semantic dark counterparts for every role and verify every state.
- **Charts** use `--chart-1` to `--chart-5` in that order. `--chart-1` is 2.8:1 on paper, so label every series directly and offer a table view.

## Surface classes

Put this block in the global stylesheet after the tokens. In a Tailwind project, keep it **outside any `@layer`**: Tailwind's utilities are layered, and an unlayered rule outranks them, which is what lets a class replace the `bg-*` and `shadow-*` a component ships with. In a standalone HTML file there are no layers to think about; put it before your own rules. Then add each class once, in the shared component, never screen by screen. A class reads its state from the element (`:disabled`, `data-state`, `data-checked`, `aria-expanded`), so no variant prefix is needed, and a Tailwind variant such as `hover:sanna-face` does not exist.

```css
@property --g-tint { syntax: '<color>'; inherits: false; initial-value: transparent; }

/* What you press: lit from above, with its own 1px edge. */
.sanna-face, .sanna-face-primary, .sanna-face-danger {
  border: 1px solid; background-clip: padding-box;
  transition-property: color, background-color, border-color, box-shadow, opacity, scale, --g-tint;
  transition-duration: 150ms; transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
}
.sanna-face {
  border-color: color-mix(in oklab, var(--foreground) 14%, transparent); background-color: var(--face-bottom);
  background-image: linear-gradient(var(--g-tint), var(--g-tint)), linear-gradient(var(--face-top), var(--face-bottom));
  color: var(--foreground);
  box-shadow: inset 0 1px 0 #fff, 0 1px 2px color-mix(in oklab, var(--foreground) 6%, transparent);
}
.sanna-face-primary, .sanna-face:is([data-state='on'], [data-pressed], [aria-pressed='true']) {
  border-color: var(--primary-edge); background-color: var(--primary-face-bottom);
  background-image: linear-gradient(var(--g-tint), var(--g-tint)), linear-gradient(var(--primary-face-top), var(--primary-face-bottom));
  color: var(--primary-foreground);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.14), 0 1px 2px color-mix(in oklab, var(--foreground) 16%, transparent);
}
.sanna-face-danger {
  border-color: var(--destructive-edge); background-color: var(--destructive-tint);
  background-image: linear-gradient(var(--g-tint), var(--g-tint)),
    linear-gradient(color-mix(in oklab, var(--destructive-tint) 55%, var(--card)), var(--destructive-tint));
  color: var(--destructive-foreground);
  box-shadow: inset 0 1px 0 #fff, 0 1px 2px color-mix(in oklab, var(--destructive) 22%, transparent);
}
.sanna-face:is(:active, [aria-expanded='true'], [data-popup-open]) { --g-tint: color-mix(in oklab, var(--foreground) 8%, transparent); }
.sanna-face-primary:active { --g-tint: rgb(0 0 0 / 0.1); }
.sanna-face-danger:active { --g-tint: color-mix(in oklab, var(--destructive) 10%, transparent); }
@media (hover: hover) {
  .sanna-face:hover:not(:active, [aria-expanded='true'], [data-popup-open]) { --g-tint: color-mix(in oklab, var(--foreground) 3%, transparent); }
  .sanna-face-primary:hover:not(:active) { --g-tint: rgb(255 255 255 / 0.06); }
  .sanna-face-danger:hover:not(:active) { --g-tint: color-mix(in oklab, var(--destructive) 5%, transparent); }
}
/* Not pressable: a quiet flat chip that keeps the edge, so a joined control's outline does not break. */
:is(.sanna-face, .sanna-face-primary, .sanna-face-danger):is(:disabled, [aria-disabled='true']) {
  opacity: 1; border-color: color-mix(in oklab, var(--foreground) 14%, transparent); background-color: var(--face-disabled);
  background-image: none; color: color-mix(in oklab, var(--foreground) 45%, transparent); box-shadow: none;
}
/* The press is a scale, never a shift. */
@media (prefers-reduced-motion: no-preference) {
  :is(.sanna-face, .sanna-face-primary, .sanna-face-danger):active:not(:disabled, [aria-disabled='true'], [aria-haspopup]) { scale: 0.97; }
}

/* A checkbox or a radio: a small lit key, orange with a white mark when chosen. `sanna-key-on` is the chosen look for a step number. */
.sanna-key {
  border: 1px solid color-mix(in oklab, var(--foreground) 22%, transparent); background-color: var(--face-bottom);
  background-image: linear-gradient(var(--card), var(--face-key-bottom)); background-clip: padding-box;
  box-shadow: inset 0 1px 0 #fff, 0 1px 1px color-mix(in oklab, var(--foreground) 6%, transparent);
}
.sanna-key:is([data-state='checked'], [data-state='indeterminate'], [data-checked], [data-indeterminate]), .sanna-key-on {
  border: 1px solid var(--brand-strong-edge); background-color: var(--brand-strong);
  background-image: linear-gradient(var(--brand-strong-top), var(--brand-strong-bottom)); background-clip: padding-box; color: #fff;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.28), 0 1px 2px color-mix(in oklab, var(--orange-800) 30%, transparent);
}
/* A switch: the track is a groove, the thumb a raised key. A slider's thumb is the same key. */
.sanna-track { box-shadow: inset 0 1px 2px color-mix(in oklab, var(--foreground) 14%, transparent); }
.sanna-track:is([data-state='checked'], [data-checked]) {
  background-color: var(--brand); background-image: linear-gradient(var(--orange-550), var(--orange-450));
  box-shadow: inset 0 1px 2px color-mix(in oklab, var(--orange-800) 30%, transparent);
}
.sanna-thumb {
  background-color: var(--card); background-image: linear-gradient(var(--card), var(--face-key-bottom));
  box-shadow: 0 0 0 0.5px color-mix(in oklab, var(--foreground) 8%, transparent), 0 1px 2px color-mix(in oklab, var(--foreground) 22%, transparent);
}
/* A bar that fills (a slider's range, a progress bar): orange, lit along its top. */
.sanna-fill { background-color: var(--brand); background-image: linear-gradient(var(--orange-400), var(--orange-550)); }

/* A field shows a value: flat white, one edge, one soft shadow. */
.sanna-field {
  border: 1px solid var(--input); background-color: var(--card); background-image: none;
  box-shadow: 0 1px 2px color-mix(in oklab, var(--foreground) 5%, transparent);
}

/* Keyboard focus. These classes set box-shadow and border, which removes a ring drawn with either, so they draw their own. */
:is(.sanna-face, .sanna-face-primary, .sanna-face-danger, .sanna-key, .sanna-key-on, .sanna-track):focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
.sanna-field:is(:focus-visible, :focus-within) { outline: 2px solid var(--ring); outline-offset: -1px; }

/* A tone: a tint lit slightly from the top, its edge, its dark text. Add `sanna-tone` and one hue. */
.sanna-tone {
  border-color: var(--tone-edge); background-color: var(--tone-tint); color: var(--tone-text);
  background-image: linear-gradient(color-mix(in oklab, var(--tone-tint) 80%, var(--card)), var(--tone-tint));
}
.sanna-tone-orange { --tone-tint: var(--brand-tint); --tone-edge: var(--brand-edge); --tone-text: var(--brand-deep); }
.sanna-tone-ink-blue { --tone-tint: var(--info-tint); --tone-edge: var(--info-edge); --tone-text: var(--info-foreground); }
.sanna-tone-moss { --tone-tint: var(--success-tint); --tone-edge: var(--success-edge); --tone-text: var(--success-foreground); }
.sanna-tone-saffron { --tone-tint: var(--warning-tint); --tone-edge: var(--warning-edge); --tone-text: var(--warning-foreground); }
.sanna-tone-brick { --tone-tint: var(--destructive-tint); --tone-edge: var(--destructive-edge); --tone-text: var(--destructive-foreground); }
.sanna-tone-plum { --tone-tint: var(--chart-4-tint); --tone-edge: var(--chart-4-edge); --tone-text: var(--chart-4-deep); }
.sanna-tone-rose { --tone-tint: var(--chart-5-tint); --tone-edge: var(--chart-5-edge); --tone-text: var(--chart-5-deep); }
.sanna-tone-sand { --tone-tint: var(--neutral-tint); --tone-edge: var(--neutral-edge); --tone-text: var(--foreground); }
/* A callout is a tone thinned by half, so a paragraph reads easily on it. */
.sanna-callout { border: 1px solid var(--tone-edge); background-color: color-mix(in oklab, var(--tone-tint) 50%, var(--card)); }
/* An icon tile: the toned square inside a 3px white ring, a hairline around each, nothing cast behind. After `sanna-tone`. */
.sanna-tile {
  border: 3px solid var(--card); background-clip: padding-box;
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--foreground) 16%, transparent), 0 0 0 1px var(--border);
}

/* A menu's list has a 4px inset, also when its options are not wrapped in a group. */
[data-slot='select-content'] > [role='listbox']:not(:has([data-slot='select-group'])) { padding: 0.25rem; }
```

| Class | Goes on | Notes |
| --- | --- | --- |
| `sanna-face-primary` | Button `default` | Espresso. One per page or action group. |
| `sanna-face` | Button `secondary` and `outline`, toggle and toggle-group items, a select that is joined to buttons | A toggle that is on turns espresso by itself. |
| `sanna-face-danger` | Button `destructive` | The brick tint with dark brick text, never a solid red button. |
| none | Button `ghost` and `link` | They stay flat: `muted` on hover. |
| `sanna-key` | Checkbox, radio item | The mark inside is white: give the check and the radio dot `text-white` or `fill-current`, never `primary`. |
| `sanna-key-on` | The number of an active or completed step | A waiting step stays plain. |
| `sanna-track`, `sanna-thumb` | Switch root and its thumb; `sanna-thumb` also on a slider thumb | Give a slider thumb `border-brand`. |
| `sanna-fill` | Slider range, progress indicator | Between two finished stops of a timeline or stepper, the line is `bg-brand`; the stretch still ahead is `bg-border`. |
| `sanna-field` | Input, textarea, select trigger, combobox and date triggers, input group, OTP slot | An input inside an input group gets no class: the group is the field. |
| `sanna-tone` + a hue | Status and count badges, avatar fallbacks, icon tiles | See **Tones**. |
| `sanna-callout` + a hue | Alert | With `sanna-tone-*` for the hue, without `sanna-tone`. |
| `sanna-tile` | Icon tile | With `sanna-tone` and a hue. |

Put the classes in the variant definitions (the `cva` call), so a link or a label drawn with `buttonVariants()` gets the face too. If the project styles variants from `data-variant` instead, every such link sets `data-variant` and `data-size` itself, or it renders flat. Remove what the classes replace from the variant: its `bg-*`, `hover:bg-*`, `shadow*`, and any translation on press.

**If the project is on current shadcn or ReUI** (components carry `data-slot` and `data-variant`), you may write the same rules as selectors on those attributes in one stylesheet and leave the generated component files untouched. The values are the same either way; never mix the two approaches in one project.

### Tones

| Hue | Class | Means |
| --- | --- | --- |
| Moss | `sanna-tone-moss` | Success, done, money in |
| Ink blue | `sanna-tone-ink-blue` | Information, waiting on someone else |
| Saffron | `sanna-tone-saffron` | Warning, needs attention |
| Brick | `sanna-tone-brick` | Error, destructive, money out |
| Orange | `sanna-tone-orange` | The brand: the default for an icon tile and an avatar |
| Plum, rose | `sanna-tone-plum`, `sanna-tone-rose` | Categories only, no fixed meaning |
| Sand | `sanna-tone-sand` | A tag or a count with no meaning of its own, such as "+2" |

- A status always has a readable label; color alone is insufficient.
- An identity keeps its color. Derive a person's or an organization's hue from its name with a hash that mixes (start at 0 and, for each character, multiply by 31 and add its code; then take it modulo the six hues orange, ink blue, moss, plum, saffron, rose), so the same one has the same color in a list, in a header, and in a menu. A plain sum of the codes gives similar names the same hue. Never pick at random on render. An identity hue may match a status hue in the same row; the status is told by its label.
- A part that already means something keeps that meaning over any identity color: money in is moss and money out is brick in every row.
- An icon inside a toned tile is the tile's dark text color, not `muted-foreground`, and has no fill of its own.

## Typography and geometry

- Use **Geist** for interface text. Reserve **Geist Mono** for genuinely code-like data. Do not use Unbounded, Inter, or Poppins as the Sanna UI font.
- Load Geist once, in weights 400 to 600, with `ui-sans-serif, system-ui, sans-serif` as the fallback. Never use a remote CSS `@import`, because it blocks rendering; importing an installed package is fine.
  - **Next:** `geist/font/sans`, with `--font-sans: var(--font-geist-sans)`.
  - **Vite, TanStack, Lovable:** `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. Their families are `"Geist Variable"` and `"Geist Mono Variable"`; `"Geist"` silently falls back. A Google Fonts `<link>` already in the head may stay.
  - **Standalone HTML:** a Google Fonts `<link>` in the head. The Claude app blocks `fonts.gstatic.com`, so there embed `assets/fonts/Geist-latin.woff2` and `assets/fonts/Geist-latin-ext.woff2` from this skill's folder as `@font-face` data URIs. If you can't, say that Geist isn't embedded.
- Use sentence case. Never apply uppercase styling or turn headings, group labels, badges, or table headers into all-caps text. Preserve genuine acronyms and user-entered names.
- Keep letter spacing at zero in what you write. An installed component keeps what it ships with.
- Use fixed, readable type sizes: approximately 22px medium page titles, 16px semibold section headings, 14px controls/body, and 12px secondary metadata. These are starting scales, not a requirement to shrink content to fit. Nothing is smaller than 12px.
- Use the page title size for stat figures, not a larger display size.
- `--radius` is 8px: controls, cards, and menus are 8px, and a row inside a menu is 6px. Status badges may be pills. Do not wrap whole sections in floating cards or nest decorative cards.

## Density

Keep interfaces compact. Tighten spacing, never type. These are the sizes ReUI and the shadcn `nova` styles ship with; a project on another style (Lovable's `new-york` ships 36px controls) sets them once in the shared components, not screen by screen.

| Element | Value |
| --- | --- |
| Buttons, inputs, and selects | 32px tall; `sm` 28px, `xs` 24px, `lg` 36px |
| Icon buttons | 32px; 28px inside a table row or a dense toolbar |
| Menu rows | 28px, in a 4px inset; 32px when a row holds an avatar and two lines |
| Navigation items | 32px |
| Top bar | 48px |
| Table header and rows | 36px and 44px, 12px cell padding |
| Page padding | 32px top and 24px sides; 24px top and 16px sides on phones |
| Between page sections | 16px, or 16px on each side of a divider |
| Within a group | 8–12px; 4px from label to field |
| Board cards and other small cards | 8px top and bottom, 12px sides |
| Dialogs, side panels, and cards | 16px padding, and every label, field, and button inside starts on that same edge |

On touch screens (`pointer: coarse`), make controls, navigation items, and menu rows 40px tall, and set input text to 16px so iOS does not zoom in. That is the only exception to the type sizes.

**Controls that share a row share a height.** A field, a select, and the button beside them are all 32px, or all `sm`; never a 36px select next to a 32px button.

## Shell and page hierarchy

- For multi-section internal tools, use a familiar sidebar and a restrained top bar with route-derived breadcrumbs. **The sidebar is `--sidebar` (the darker sand) and the page is `--background` (paper)**, as a sheet with a soft shadow lying on it. Cards and tables on the page are `--card` (white). Never give the sidebar and the page the same tone.
- The selected navigation item is the paper color with a hairline around it; a hovered one is `--sidebar-accent`. The ordinary `accent` is too close to the sidebar's sand to show there.
- Below 960px, the sidebar becomes a drawer opened from a menu button in the top bar. Keep page titles, descriptions, optional metadata, and actions in one shared page-header pattern.
- Use at most one primary button per page or action group; keep secondary actions outline or ghost. Put the main action in a predictable place, not scattered across multiple sections.
- Make settings a grouped navigation plus an unframed content area with clear headings and dividers, rather than a grid of unrelated cards.
- Keep navigation group headings plain text with consistent alignment and typography: no pills or colored dots around team titles.
- Choose navigation labels and the home view for the new product. Do not carry another tool's navigation into it.
- When related views share a selected scope, show it once, keep it consistent across navigation, and avoid duplicating the same scope in every title and toolbar.

## Controls and states

- Use the project's shared Button, Select, Badge, dialog, and form components. Extend semantic variants rather than styling each screen independently or overwriting existing UI primitives with an installer. If a primitive is missing, add the stock shadcn/ui one instead of hand-writing it.
- **A joined control is one object.** Parts that touch share one face, one edge color, and one height, and only the outer corners are rounded.
  - A select between two buttons (a month stepper: before, the month, after) is one of the buttons: `sanna-face`, not `sanna-field`.
  - A group that holds a text field (a phone number with its country, a search with its button) is a field throughout: `sanna-field` on the group, nothing lit inside it.
  - A filter chip (field, operator, value, its menu button) is flat throughout: the paper color with a `border` edge, and `muted` on hover. Its menu button is not lit.
  - A part that cannot be used right now goes quiet but keeps the group's edge.
- **Every menu opens below its trigger, aligned to the trigger's left edge, 4px away.** A select never opens on top of its trigger. Base UI: `<SelectContent align="start" alignItemWithTrigger={false}>`. Radix: `<SelectContent position="popper" align="start">`.
- **Every menu looks the same inside**, whether it is a select, a dropdown menu, a combobox, or an autocomplete: a 4px inset on all four sides, 28px rows, the highlighted row filled with `accent`, a check at the right of the chosen one, and no other mark on it. If a select's options sit flush against the edge, its list is missing the inset: wrap the options in the group component or pad the list.
- Hover on a ghost button or a table row is `muted`, or `muted-hover` on a surface that is already `muted`. A highlighted menu row and a selected item are `accent` with foreground text, with no change in font weight.
- Keyboard focus is always visible: 2px of `ring` with a 2px offset, or just inside the edge on fields. The surface classes draw it; check it survives on anything you style by hand.
- Use the tinted Badge variants for statuses and counts (`sanna-tone` and a hue). A plain outline badge is for a neutral fact such as a country code or a version.
- Use familiar icons for tool actions and provide accessible names and tooltips. Use text or icon-plus-text for clear commands. Use switches for binary settings, selects for option sets, and tabs for views.
- Use an accessible confirmation dialog for destructive or consequential actions, never `window.confirm`. Keep confirmations consistent across the app. An action with a visible Undo needs no dialog. Ask before discarding unsaved edits.
- Distinguish loading, empty, error, pending, and disabled states. Use shape-matched skeletons; show a brief disabled reason. An empty state has an orange icon tile, one line, and at most one action. Filtered empty lists should offer a way to clear filters.
- Make save behavior unambiguous. Group related form edits under one Save; immediate-save controls need visible pending/success/error feedback. Surface refused writes and restore prior state rather than silently presenting an unsaved change as saved. Say how to recover in every error, and keep errors and Undo on screen until dismissed.
- Keep keyboard focus in place. Busy buttons stay focusable, and after a rerender or route change focus moves to the equivalent new control or the page title.
- State the real outcome in notifications. An update request is not proof that content is visible or a deployment has finished; show known blockers near the relevant control.

## Components and ReUI

The design system's parts are shadcn/ui primitives and [ReUI](https://reui.io) components, **used as they ship**: their shape, size, radius, type, and motion stay. Sanna comes from the tokens and the surface classes, not from reshaping a part. Build from the project's shared components first, then shadcn/ui, then ReUI for anything more complex: a data grid, filters, a kanban board, a date selector, a stepper, a timeline, a tree, an icon tile, a frame, a file-type icon, a number field, a phone input. Do not hand-write what one of them provides.

- **Find it.** Use the ReUI MCP if it is connected. Otherwise, `https://reui.io/llms.txt` lists every component and its docs.
- **Install the right build.** ReUI ships Base UI and Radix builds with different APIs, and it targets Tailwind v4, so don't add it to a v3 project. Set `@reui` under `registries` in `components.json`:
  - `style` is `base-*` or `radix-*`: `"https://reui.io/r/{style}/{name}.json"`.
  - Any other style with Radix, including `new-york` in Lovable projects: `"https://reui.io/r/radix-nova/{name}.json"`. Otherwise ReUI silently serves Base UI.
  - Then run `npx shadcn@latest add @reui/<name> --dry-run`, and run it again without the flag. Some Radix items still depend on `@base-ui/react`, such as the data grid.
- **If you cannot run the CLI,** fetch that URL and follow redirects. It returns JSON with each file's contents and dependencies. Fetch any `@reui/*` dependencies too, and write the files under the project's `components` alias. Replace `IconPlaceholder` with the matching lucide icon, and import `cn` from the project's helper.
- **Protect what exists.** Answer no to every overwrite prompt and never pass `--overwrite`; `--yes` does not answer them. Keep the project's own Button, Badge, and other primitives. Afterwards, restore Sanna's values for any `--info`, `--success*`, `--warning*`, or `--invert*` the CLI added.
- **Do not restyle or retime an installed part.** If one looks wrong in Sanna's colors, the fix is a token or a surface class in the global stylesheet, so every use of the part changes at once. Generated component files are not edited by hand; change behavior from the place that uses the part (a prop, a `className`, a wrapper).
- **Read before you write.** Read the installed files before writing props, and never guess a prop or item name.
- **Containers.** Use one container family per screen: ReUI's Frame (a `muted` band with a title over white panels) when the screen is mostly lists and tables, or Card when it is mostly forms and settings. A small form on a list screen goes in a Frame too. Never a Card inside a Frame or a Frame inside a Card.
- **Icon tiles.** A row's or an empty state's icon sits on a ReUI IconTile with `sanna-tone`, a hue, and `sanna-tile`, 32px in a list row and in a page header. Not a bare grey glyph, and not a plain outlined square.
- **Parts without a library.** In a standalone HTML file, or where a part cannot be installed, draw it to these shapes, with the surface classes on top:
  - **Frame:** `muted` at half strength with a `border` edge, 8px radius, 3px padding; a title row (14px semibold, 12px metadata under it) with 12px side padding; then white panels with a `border` edge and a 4px radius, each with its own padding.
  - **Card:** white, a `border` edge, 8px radius, 16px padding.
  - **Badge:** 20px tall, 5px side padding, 12px medium text, 5px radius, a 1px edge.
  - **Avatar:** a 32px circle with 12px initials; 24px in a dense row.
  - **Menu:** `popover` white, 8px radius, a hairline of `foreground` at 10%, a soft shadow (`0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`), then the inset and rows from **Controls and states**.
  - **Sheet (the page beside the sidebar):** `background`, 12px radius, 8px away from the window's top, right, and bottom edges, a soft shadow (`0 1px 3px rgb(0 0 0 / 0.1)`).
  - **Icons:** lucide, 16px, 2px stroke, `currentColor`.
- **Stay on the free tier by default.** Components and `c-*` examples need no license. Blocks and Motion Icons do, so use them only if the project already has one. Never put `REUI_LICENSE_KEY` in code or in chat.

## Tables, boards, and mobile

- Do not cramp tables to fit the viewport. Keep names, dates, numbers, and headers on one line, truncate free text at a maximum width, align headers with their cells, and use the row height and cell padding from the density table. Headers are 14px medium `muted-foreground`. Right-align amounts with `tabular-nums`.
- Give wide tables and boards their own horizontal scrolling container, and make sure a table that fits shows no scrollbar: an empty table must not scroll sideways. Keep the page shell within the viewport using shrinkable grid/flex children; do not rely on whole-page overflow.
- Rows of the same list end on the same edge. If some rows have an action at the end and one does not, keep the action's space in that row so the columns before it stay aligned.
- Let toolbars and page actions wrap cleanly on narrow screens while keeping each control legible. Do not shrink fonts with viewport width or squeeze names and email addresses into unreadable columns.
- Keep counts, icon buttons, tiles, and board columns dimensionally stable so pending states and labels do not shift the layout.
- Preserve keyboard access for clickable rows and interactive boards. Offer an explicit alternative to dragging, such as a Move to menu; pointer dragging must not be the only way to act.
- If a board's columns come from product data, read that data rather than treating example stage names as design constants.

## Review before delivery

If you can't render, say which of these you didn't run. A check you did not run is not a pass.

- **Faces.** Every default, secondary, outline, and destructive button on every screen is lit, links styled as buttons included. Search the code for the button's variant helper used outside the Button component, and look at each one.
- **Joined controls.** In every group of touching parts, each part has the same face, edge color, and height. The select's hidden input does not count as a field.
- **Rows.** Controls side by side are the same height, and labels, fields, and buttons in a card or dialog start on the same left edge.
- **Menus.** Open every select, dropdown menu, combobox, and date picker on the screen. Each opens below its trigger, aligned left, with the 4px inset and no option touching the edge.
- **Surfaces.** The sidebar, the page, and the cards are three different tones. No grey from a template remains: search for `zinc`, `slate`, `gray`, `neutral`, and hex colors in feature code.
- **Tones.** No tag, avatar, or icon tile with a meaning or an identity is neutral grey, and the same person or organization has the same color everywhere.
- **Orange.** It appears only on what is chosen or filled, on orange-toned parts, and on the first chart series. No orange button, no orange text under 4.5:1.
- Check a real desktop and phone-sized screen: readable text, aligned headers, no incoherent overlaps, no page-wide horizontal spill, and internal scrolling only where content does not fit.
- Exercise the central interaction through the UI, including save/read-back and error handling when relevant. Do not claim an authenticated flow was verified from a signed-out screen.
- Check keyboard focus on a button, a field, a checkbox, and a menu, plus accessible control names, contrast, and reduced-motion behavior.
- Scan for uppercase styling, non-Geist fonts, a lit face on a field, a flat or glowing button, a stamped button, cramped table cells, and spacing looser than the density table.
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
