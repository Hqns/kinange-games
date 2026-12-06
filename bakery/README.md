# Bakery Merge

A fast, casual merge-and-serve bakery game. Bake dough, merge matching pastries up the chain, and serve customer orders against the clock.

## How to open

The game is a single self-contained `index.html` (no build step, no dependencies, works offline).

- **Quickest:** serve the folder with any static server, e.g. `python3 -m http.server 8000` in this folder, then open `http://localhost:8000/` in a browser.
- Or open it in the OpenGame studio as a template game (`game.json` is the catalog entry, `cover.webp` the cover art).
- Opening `index.html` directly from disk also works in most browsers.

Best played in portrait on a phone-sized window (the playfield is 450 × 800), but it scales to any screen.

## How to play

- **Tap the oven** at the bottom to bake a dough.
- **Drag two matching pastries together** to merge them up the chain: Dough → Bun → Croissant → Cake → Crown Cake.
- **Drag a pastry onto a customer** who is asking for it to serve the order and earn money. Customers wait 28 seconds before leaving.
- **Goal:** earn **$250 within 90 seconds**. Buns earn $15, Croissants $35, Cakes $75 and Crown Cakes $150 — higher merges pay off fast.

## Controls

- Mouse or touch: tap and drag (pointer-based, works on desktop and mobile).
- Speaker icon (top right): mute / unmute sound.

## Notes

- Cosmetic rebrand of the Merge Bakery template: new "Bakery Merge" branding and a warmer premium café palette. Gameplay, item chain, prices and the $250 / 90-second balance are unchanged from the original design.
- Verified playable headlessly (Chromium): oven spawn, merging, serving, timer and the win state all pass.
