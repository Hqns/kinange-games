# Bakery Merge — Telegram Mini App build

Copy of `bakery-merge/` with the Telegram WebApp SDK integrated. The original
folder is untouched.

What changed vs. the original (all in `index.html`):

- Loads `https://telegram.org/js/telegram-web-app.js` in `<head>`.
- Inline bootstrap (guarded — no-ops when `window.Telegram` is absent, so the
  game still runs standalone in any browser):
  - `Telegram.WebApp.ready()` and `.expand()`
  - `setHeaderColor('#a05a3c')` — the game's warm bakery-brown top gradient
  - `setBackgroundColor('#101725')` — the game's dark letterbox colour
  - `disableVerticalSwipes()` (Bot API 7.7+, feature-checked) so drags don't
    bounce/close the Mini App
  - Publishes `tg.viewportStableHeight` (falling back to `viewportHeight`) as
    the CSS variable `--tg-viewport-height`, refreshed on `viewportChanged`
- CSS: `--tg-viewport-height` (default `100dvh`) now drives the body height
  and the canvas size instead of raw `100dvh`; `overscroll-behavior: none`
  added to stop scroll bounce.

To ship it: host this folder over HTTPS at a stable URL and point the bot's
Web App button at `index.html` — see
`../telegram-mini-apps/BOTFATHER_CHECKLIST.md`.
