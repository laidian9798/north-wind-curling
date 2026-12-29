# NORTH WIND · 北风

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/laidian9798/north-wind-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/laidian9798/north-wind-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

Polar night curling on a frozen lake: deep-blue night ice, warm lanterns along
the banks, a green aurora overhead, and the aurora spirit throwing yellow
stones against your red ones. Six ends, four stones each per end, hammer
throws last — closest to the button scores.

![NORTH WIND](screenshots/1-north-wind.jpg)

## How to play

- **Aim** with the mouse (or ↑/↓ for fine aim). The dashed red line previews
  the stone's curling path at draw weight.
- **A / D** flips the curl direction (▼ bends down-screen, ▲ bends up).
- **Hold** mouse or Space to charge the power bar, **release** to deliver.
  The white tick is draw weight — a stone released there stops on the button.
  Push past it for takeouts.
- **Hold again while your stone slides to SWEEP**: sweeping melts the pebble,
  so the stone runs further and curls less. Watch the polished brush trail.
- The aurora spirit draws, guards and takes out — and occasionally misses.
- **R** restarts the match, **M** mutes the synthesized sound.

Scoring is real curling scoring: only one team scores per end, one point for
every stone closer to the button than the opponent's best. The team that
doesn't score gets the hammer next end; a blank end keeps the hammer. Tied
after six ends? One extra end decides it.

## Run it

The game is a single static file with no build step and no network requests:

```sh
node serve.ts            # http://localhost:8080
```

or just open `game/index.html` in a desktop browser. Screenshot tableaux live
at `?shot=1` … `?shot=4`, and `?selftest` runs the physics/scoring checks.

Hand the entry in (copies `game/` + `screenshots/` out and writes
`dossier.json` with the vendored make.fun library):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Layout

- `game/index.html` — the whole game: canvas 2D, WebAudio synth, no assets.
- `main.ts` — hand-in program (Node 22+, standard library only).
- `serve.ts` — tiny static server for local play.
- `screenshots/` — four real renders (`?shot=1..4`, see `shots.json`).
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## License

MIT — see [LICENSE](LICENSE).
