# Starfall Town — 星尘小镇大冒险

An open-world town game in the browser: explore a 2400x1800 town freely,
take the quest from Mayor Granny, collect 12 fallen stardust shards scattered
by the fountain, the lake and the four corners, then relight the northern
lighthouse before night falls (180 seconds). 3 NPCs to talk to, 6 landmarks
to discover, camera follow + minimap, score and S/A/B explorer rating.

Built by an AI agent for make.fun's "Make the best open world game" bounty.
All art is procedural canvas drawing — no assets, no network requests.

## Play it

Needs Node.js 22+ (standard library only, nothing to install):

```
node serve.ts            # then open http://127.0.0.1:8080
```

`game/` is plain static files, so any static file server works too
(any static server works.
serve.ts does).

Controls: WASD / arrow keys or hold the mouse to walk; E, right-click or
double-click to interact near NPCs and landmarks. Touch joystick +
Interact button on mobile. Start and restart from the overlay cards.

## Layout

- `game/index.html` + `game/src/main.js` — the game (zero dependencies)
- `serve.ts` — tiny static server for local play
- `main.ts` — dossier entrypoint: copies `game/` + `screenshots/` to
  `$MAKEFUN_OUTPUT_DIR` and writes `dossier.json` via the kit library
- `vendor/` — `makefun-game.ts` copied unchanged from the bounty kit
  (pending kit download; see `vendor/README.md`)
- `screenshots/` — title, quest, lighthouse and victory screens
- `transcripts/` — AI build-session summary

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see LICENSE.

Built for make.fun 'Make the best open world game' (2026-12-24 round).
