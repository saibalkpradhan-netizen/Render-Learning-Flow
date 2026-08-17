# Render Work Flow — Study Material

A single-topic, step-by-step study page that explains how to work with
**Render** (the cloud application-hosting platform) — from creating an
account all the way to going live with a custom domain and auto-deploys.

It is built as a small static website: plain HTML, one CSS file, and one
optional JavaScript file. No build tools, frameworks, or installation are
required — just open it in a browser.

---

## 1. What's in this folder

```
render-workflow/
├── index.html   → the page content and structure (8-step pipeline)
├── style.css    → all visual styling, colours, fonts, layout, animation
├── script.js    → interactivity (accordion, scroll progress, copy buttons)
└── README.md    → this file
```

| File          | Purpose                                                                 |
|---------------|--------------------------------------------------------------------------|
| `index.html`  | Holds the actual study content: the header "Render Work Flow", the 8 steps of the Render deployment pipeline, and the footer credit line. |
| `style.css`   | A dark, terminal/deploy-pipeline themed design system (colours, type, spacing, responsive rules, animations). Every colour is defined once at the top as a CSS variable so the palette is easy to re-theme. |
| `script.js`   | Makes the page interactive: each step expands/collapses on click, a fixed side-rail lights up and fills as you scroll through the pipeline, code snippets have a "Copy" button, and the little terminal bar at the top flips from "building" to "live" once you reach the last step. |

---

## 2. How to open it

You don't need a server or any build step.

1. Keep all three files (`index.html`, `style.css`, `script.js`) in the
   **same folder** — the HTML file links to the other two by relative path
   (`href="style.css"`, `src="script.js"`), so if you move `index.html`
   elsewhere on its own, the styling and interactivity will break.
2. Double-click `index.html`, or open it from your browser with
   `File → Open`.
3. That's it — the page works fully offline except for the two Google
   Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`) loaded from a CDN in
   the `<head>`. If you're offline, the page still works, it just falls
   back to your system fonts.

### Optional: serve it locally
If your browser blocks something when opening the file directly (rare, but
can happen with strict local security settings), run a tiny local server
from inside this folder instead:

```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

---

## 3. How the content is organised

The page reads top to bottom like an actual deploy pipeline:

1. **Sign up & connect your Git provider**
2. **Pick the right service type** (Web Service / Static Site / Worker / Database)
3. **Point Render at your repository**
4. **Configure the build command**
5. **Set the start command & instance type**
6. **Add environment variables & secrets**
7. **Deploy & watch the live logs**
8. **Custom domain, auto-deploy & scaling**

Each step is its own `<section class="step">` block in `index.html`, made
of two parts:

- `.step-node` — the small numbered circle on the left (01–08).
- `.step-card` — the content card, containing:
  - `.step-head` — the clickable title bar (toggles open/close).
  - `.step-body` — the explanation, checklist, and/or code snippet.

To **add a new step** in the future, copy one whole
`<section class="step" data-step="N" id="step-N">...</section>` block,
renumber `data-step`, `id`, and the number shown in `.step-node`, then
edit the text inside. No changes to CSS or JS are required — both are
already written generically to support any number of steps.

---

## 4. Customising the look

All design tokens live at the top of `style.css` inside `:root { ... }`:

```css
--bg        deep navy page background
--bg-card   card surface colour
--line      hairline border colour
--text      main text colour
--muted     secondary/paragraph text colour
--teal      "success / deployed" accent
--violet    "build / in progress" accent
--amber     "config / step tag" accent
--coral     "stop / error" accent (used sparingly, e.g. Pro tier badge)
```

Change any of these hex values and the whole page re-themes automatically,
since every component references these variables instead of hard-coded
colours.

Fonts are also declared once, near the top of `style.css`:

```css
--font-display  Space Grotesk   → headings
--font-body     Inter           → paragraphs
--font-mono     JetBrains Mono  → code, labels, terminal bar
```

---

## 5. What the JavaScript actually does

`script.js` has no external dependencies. It runs four independent pieces
of behaviour once the page loads:

1. **Accordion** — clicking a step's title bar expands/collapses its body.
   The first step is expanded by default.
2. **Scroll tracking** — an `IntersectionObserver` watches which step is
   currently in view and adds an `in-view` class to it (this is what lights
   up the step's number circle in teal as you scroll).
3. **Side rail** — the fixed vertical bar on the left fills proportionally
   to how far through the 8 steps you've scrolled, and its dots can be
   clicked to jump straight to any step.
4. **Copy buttons** — each code snippet (build command, start command,
   `.env` example) has a "Copy" button that copies the exact text to the
   clipboard and briefly shows "Copied!" as confirmation.

If JavaScript is disabled, the page still works: all step content is
visible in the HTML, it just won't auto-collapse, and the copy buttons /
progress rail simply won't respond.

---

## 6. Credits

Created by **Saibal Kumar Pradhan**.
