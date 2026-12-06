# Gym Tycoon — Telegram Mini App build

Copy of `gym-tycoon/` with the Telegram WebApp SDK integrated. The original
folder is untouched.

What changed vs. the original:

- `index.html` `<head>` now loads `https://telegram.org/js/telegram-web-app.js`
  followed by the new `js/telegram.js`, before the game scripts.
- `js/telegram.js` — guarded bootstrap (no-ops when `window.Telegram` is
  absent, so the game still runs standalone in any browser):
  - `Telegram.WebApp.ready()` and `.expand()`
  - `setHeaderColor('#E9F0EA')` — the game's paper/desk background
  - `setBackgroundColor('#CFE0D2')` — the game's letterbox green
  - `disableVerticalSwipes()` (Bot API 7.7+, feature-checked) so drags don't
    bounce/close the Mini App
  - Publishes `tg.viewportStableHeight` (falling back to `viewportHeight`) as
    the CSS variable `--tg-viewport-height`, refreshed on `viewportChanged`
- `css/style.css` — appended "Telegram Mini App viewport" section:
  `--tg-viewport-height` (default `100dvh`) pins `.game-root` and
  `.modal-backdrop` heights, and `overscroll-behavior: none` stops scroll
  bounce. No existing rules were changed.

To ship it: host this folder over HTTPS at a stable URL and point the bot's
Web App button at `index.html` — see
`../telegram-mini-apps/BOTFATHER_CHECKLIST.md`.
