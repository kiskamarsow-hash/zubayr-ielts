# Living Study v2: theme and motion layer

This is a visual layer that sits on top of the existing zubayr-ielts.com app. It adapts the "Living Study Studio" and "auth" mockups:
- An obsidian glass dark theme.
- Plus Jakarta Sans for display text and JetBrains Mono for labels.
- A cursor spotlight on cards.
- Staggered spring entrances.
- Slow ambient light orbs.

It changes no markup, copy, routes, scripts or behaviour.

## Files

| File | What it is |
|---|---|
| `zi-v2.src.css` | Readable source. Edit this one. |
| `build.py` | Inlines the three subset woff2 fonts and minifies the source into `zi-v2.css`. |
| `zi-v2.css` | Built file, served as `/assets/zi-v2.css` from D1 (`file:/assets/zi-v2.css`). |
| `zi-v2.loader.js` | Appended to the end of `/assets/extra.js`. It loads the stylesheet and runs the extras below. |
| `extra_css.live.css` | Snapshot of the sitewide `extra_css` row. It isn't changed by v2. |

## How it switches on (preview)

- Open any page with `?zi-v2=1` to turn the preview on. It's remembered in `localStorage['zi-v2']`.
- Open any page with `?zi-v2=0` to turn it off.
- Students without the flag never download `zi-v2.css`.
- `/tests/*` exam pages are skipped on purpose, so the exam UI and the sequential listening flow are untouched.

## What the loader does when the preview is on

- **Theme:** it follows the device's light or dark setting, unless the student chose Light or Dark with the existing switch (`localStorage['zi-theme']`).
- **Theme switch:** colours glide for 0.6s instead of snapping.
- **Cursor spotlight:** one passive `pointermove` listener and at most one style write per frame. It only runs with a mouse, and is off for touch and for reduced motion.

## Accessibility

- Under `prefers-reduced-motion: reduce`, entrances, floating, orbs and spotlight transitions are all turned off.
- On touch screens (`hover: none`) the spotlight is not drawn.
- Every entrance animation uses fill-mode `backwards`. No transform is left on elements afterwards, so fixed popups inside them keep working.

## Deploying a change

1. Edit `zi-v2.src.css` and run `python3 build.py <fonts-dir>`.
2. Update the D1 row `file:/assets/zi-v2.css`.
3. Bump `extra_ver` to bust the cache.

## Rollback

The D1 row `backup:file:/assets/extra.js:pre-ziv2` holds the exact `extra.js` from before v2. To undo:
1. Copy that row back into `file:/assets/extra.js`.
2. Bump `extra_ver`.
3. Optionally delete `file:/assets/zi-v2.css`.

## Going live for everyone (not done yet)

1. Remove the flag check in the loader.
2. To avoid a flash of light colours on dark devices, move the "follow the device" check into the gate Worker's inline `<head>` script, next to the existing `zi-theme` check.
