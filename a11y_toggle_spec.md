## Accessibility toggle (Webflow-friendly spec)

You asked for an accessibility toggle that feels deliberate and “product-y”, not bolted on.

### What it controls (3 toggles)

- **Text size**: Normal / Large
- **Contrast**: Default / High contrast
- **Motion**: Default / Reduced motion

Also respect OS preferences automatically:
- `prefers-reduced-motion`
- (optional) `prefers-contrast` where supported

### UX placement

- Add an **“Accessibility”** button in the header (right side).
- Opens a small modal/popup (keyboard-trappable, ESC to close).
- Each toggle is a real `<button>` with `aria-pressed=true/false`.

### Implementation approach

- Toggle CSS classes on `<body>`:
  - `a11y-large`
  - `a11y-contrast`
  - `a11y-reduce-motion`
- Persist preferences in `localStorage` so it “sticks” across pages.

### Minimal custom code (drop into Webflow)

Put this into **Site settings → Custom Code → Footer** (or page footer if you prefer):

```html
<style>
  @media (prefers-reduced-motion: reduce) {
    * { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; }
  }

  body.a11y-large { font-size: 112.5%; }
  body.a11y-reduce-motion * { transition: none !important; animation: none !important; }

  /* High-contrast mode: tailor these tokens during build */
  body.a11y-contrast { background: #000 !important; color: #fff !important; }
  body.a11y-contrast a { color: #7dd3fc !important; }
</style>

<script>
(function () {
  const KEY = "a11y_prefs_v1";
  const defaults = { large:false, contrast:false, reduceMotion:false };

  function apply(p) {
    document.body.classList.toggle("a11y-large", !!p.large);
    document.body.classList.toggle("a11y-contrast", !!p.contrast);
    document.body.classList.toggle("a11y-reduce-motion", !!p.reduceMotion);
  }
  function load() {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch { return { ...defaults }; }
  }
  function save(p) { localStorage.setItem(KEY, JSON.stringify(p)); apply(p); }

  window.A11Y = {
    get: () => load(),
    set: (next) => save({ ...load(), ...next }),
    toggleLarge: () => { const p = load(); save({ ...p, large: !p.large }); },
    toggleContrast: () => { const p = load(); save({ ...p, contrast: !p.contrast }); },
    toggleReduceMotion: () => { const p = load(); save({ ...p, reduceMotion: !p.reduceMotion }); },
  };

  document.addEventListener("DOMContentLoaded", () => apply(load()));
})();
</script>
```

### Wiring in Webflow Designer (no-code)

- Create three buttons in your accessibility modal:
  - “Large text” → on click: `A11Y.toggleLarge()`
  - “High contrast” → on click: `A11Y.toggleContrast()`
  - “Reduce motion” → on click: `A11Y.toggleReduceMotion()`

If you want, I can provide the exact Webflow-friendly “Embed” snippets to attach to each button.

