# Accessibility Report — Competency Desk (WCAG 2.2 AA Target)

Implemented accessibility measures verified through code inspection and automated Playwright keyboard/role queries:
- **Keyboard Operability**: Skip-to-main-content link, `Ctrl/⌘ + K` command palette, `A–D` / `1–4` answer keys, `N`/`P` navigation, `F` flagging, `Esc` modal dismissal, visible `:focus-visible` focus rings (`src/index.css`).
- **Typography & Preferences**: Adjustable question font scaling (`sm` 92% / `md` 100% / `lg` 118%), `prefers-reduced-motion` toggle and CSS media support, light/dark/system themes with high-contrast slate/navy/emerald/red tokens, tabular figures (`.tnum`).
- **Non-Color-Reliant Signifiers**: Level emblems L1–L5 use distinct geometric polygons and point counts in addition to color; quiz feedback uses checkmark/cross symbols and labels alongside color highlights.
- **Pending Full Audit**: Automated `axe-core` scan across all 19 routes and assistive-technology screen-reader verification remain recommended prior to non-pilot academic expansion.
