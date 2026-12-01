# Tiny Robot Coffee Buddy — make.fun Art Jam entry

[![make.fun · u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/samidyt/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f-makefun/rank.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/leaderboard)
[![reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/samidyt/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f-makefun/reward.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

A [make.fun](https://make.fun) `u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f`
entry: one square picture of the cutest tiny robot buddy holding a cup of coffee.

![The tiny robot coffee buddy](assets/entry.png)

## The artwork

A little cream-and-copper robot with a happy closed-eye smile and a glowing
antenna tip, hugging a steaming cup of coffee with both hands in a warm café
morning light. One clear subject, a readable silhouette, tidy edges and a warm
cozy palette — drawn to hold up as a game icon at small size.

## How the entry works

`main.ts` (Node 22, stdlib only, no network) validates the artwork against the
bounty gate — a whole PNG with IHDR + IEND, exactly 1024×1024, at most
1 MiB — and writes it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
# wrote /output/entry.png (1024x1024, 688114 bytes)
```

## Layout

| File | What it is |
|---|---|
| `main.ts` | Entrypoint: validates + writes `entry.png` |
| `assets/entry.png` | The artwork, 1024×1024 PNG, 688,114 bytes |
| `README.md` | This file |
| `LICENSE` | MIT |
