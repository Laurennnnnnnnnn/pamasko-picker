# Pamasko Picker

A Christmas game that randomly picks a Philippine peso gift.

## Run
Unzip, then open `index.html` in a browser. No install or build step.
Internet is only needed for the Google Fonts; without it, system fonts are used.

## Files
- `index.html`: page layout
- `css/styles.css`: colors, money designs, animations
- `js/app.js`: game logic

## Where to edit (js/app.js)
- Amounts, bill colors and default on/off: `BILLS` and `COINS` (values are in centavos)
- Quick settings for Carolers, Inaanak and Kamag-anak: `on('#who', ...)`
- Money drawings: `art()`
- Reveal modes: `GAMES`

The gift list and your custom categories are saved in the browser's localStorage.
The money art is original play money. It is not legal tender.
