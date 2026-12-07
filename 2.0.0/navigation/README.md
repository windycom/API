# Customize the user interface

Customize or hide the embedded map controls with CSS scoped under `#windy`. Internal selectors can change between library versions, so verify these selectors when upgrading to a new library version.

In `style.css`, the example hides four built-in controls:

- `#mobile-ovr-select` — overlay switcher button
- `#embed-zoom` — zoom in/out controls
- `#legend-mobile` — color scale legend
- `#bottom` — bottom timeline / forecast bar

Because the library loads `lib.css` dynamically and wraps its default rules in `:where(#windy)` (zero specificity), prefixing your selectors with `#windy` overrides the built-in styles without needing `!important`.

When moving `#logo-wrapper` with `bottom`/`left`/`right`, reset `top: auto` (to clear `top: 0` from `.top-border`), `transform: none` (to clear the default centering `translateX(-50%)`, which would otherwise clip the logo near the left edge), and `left: auto` when positioning with `right` (to clear the default `left: 50%`).

The Windy logo must remain visible, unscaled, fully opaque, and clickable. Its link must continue to point to its original target.
