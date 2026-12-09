# APEX Motors

A cinematic, responsive luxury car showroom built with HTML, CSS and vanilla JavaScript. All inventory, specifications and prices are illustrative; this is a learning project, not a real dealership.

## Run locally

Open `index.html` directly in a modern browser. For a consistent local origin and storage, serve this folder:

```sh
python3 -m http.server 8081
```

Visit <http://localhost:8081>. No installation, build, account, paid API or network connection is needed. All photographs are bundled locally.

## How it works

- **Catalog:** `vehicles` in `app.js` is the source of truth for six listings. Search matches brand, model, year and paint colour. Brand filters combine with search; sort uses numeric price or power. The result count and empty state update together.
- **Details:** Each listing opens a native modal dialog with its specifications and viewing action.
- **Comparison:** Choose up to three cars. A persistent shortlist enables a side-by-side, horizontally scrollable specification table once two cars are selected. Remove or clear selections at any time.
- **Viewing requests:** A validated form saves only the latest request on the device. It sends no email and makes no booking. Past dates are rejected. Clear `apex-viewing-request` in browser storage to remove the saved personal information.
- **Responsive navigation:** The compact menu has an expanded state, closes when a destination is selected, and responds to Escape.

## Files and techniques

- `index.html`: semantic landmarks, accessible form labels, dialogs and section structure.
- `styles.css`: fluid typography, grid catalog, cinematic photo overlays, responsive breakpoints and reduced-motion support.
- `app.js`: catalog rendering, event delegation, sorting, comparison and local form state. No framework or libraries.
- `assets/`: optimized local photographs, favicon and `SOURCES.txt` attribution.

The comparison key is `apex-motors-v1`. Stored IDs are validated and deduplicated; invalid JSON or unavailable storage falls back to a working in-memory experience. User-entered text is never interpolated into HTML. Native dialogs provide focus trapping and Escape handling. Announcements use a live status region, every control is keyboard accessible, and CSS honours reduced motion.

## Try these flows

1. Filter Lamborghini, search `yellow`, then reset. Search an impossible model to see the empty state.
2. Sort by price and inspect a vehicle’s specifications.
3. Compare three cars, try a fourth, remove a car, and reload to check persistence.
4. Request a viewing, test required fields and date validation, then submit a local demonstration request.
5. Test the menu, catalog, dialogs and comparison table at narrow widths and with a keyboard.

Photography is representative of each listing; model-year, trim, performance and pricing are demonstration data rather than verified sales claims. There is no backend, authentication, real-time stock or external communication.
