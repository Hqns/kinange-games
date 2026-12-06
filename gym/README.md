# Gym Tycoon

A retro, hand-drawn gym-management tycoon game for the browser. Build your
fitness empire: seat members on workout equipment, run the floor serving
drinks and towels, wake up sleepy members, collect coins, hire staff and
upgrade your club through 7 growth stages — from a humble **Garage Gym** to a
**Fitness Empire**.

## How to open

No build step, no server required:

- **Easiest:** double-click `index.html` to open it in any modern browser.
- Or serve the folder with any static server, e.g.
  `python3 -m http.server` in this folder, then visit `http://localhost:8000`.

Works on desktop and mobile (portrait layout). Progress is saved automatically
in your browser's local storage.

## How to play

1. Tap **Open Club** to start the day. Each day lasts ~75 seconds.
2. **Tap or drag** a waiting member onto a free station (Smart Treadmill,
   Free Weights Zone, Yoga Studio Mat, Boxing Arena).
3. While members work out, **tap their service bubbles** — water, towel,
   shake — and tap sleepy members' **Zz** bubbles to wake them. Fast service
   builds your Combo and earns bigger tips.
4. When a workout finishes, **tap the coins** to collect, and **tap sweat
   puddles** to mop them (Day 5 mopping pays a bonus).
5. Fill the **Fever** meter and ring the Fever Bell for 2× workout speed.
6. Between days, spend coins in **Club Upgrades & Staff**: unlock the Boxing
   Arena, upgrade to Pro Equipment, open the Energy Smoothie Bar, hire a
   Floor Cleaner and a Head Coach, and install Premium Brand Signage to
   attract VIP members.

## The 7 growth stages

1. Garage Gym Launch
2. Neighborhood Gym
3. Fitness Club Nights
4. Premium Club — VIP Day
5. Mega Gym Rush
6. Elite Fitness Center
7. Fitness Empire Finale — then endless Empire Tour days

## Controls

- **Mouse / touch:** tap, drag — everything is pointer-driven.
- **EN / 中 button:** switch language (English / Chinese).
- **Speaker button:** sound on/off.
- **Book button:** Star Members album. **Trophy button:** revenue board.
- **Receipt:** at day's end you can download a 3:4 daily receipt poster (PNG).

## Files

- `index.html` — game shell
- `css/style.css` — styling
- `js/data.js` — members, stations, stages, upgrades (all game content)
- `js/game.js` — game engine
- `js/sound.js`, `js/storage.js`, `js/poster.js` — audio, saves, receipt poster
- `game.json` — title, description, controls and 10-language metadata
- `icons/` — UI icons
