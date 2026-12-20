# One Line From a Houseplant That Has Given Up

[![competition](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/jiqiren8812/houseplant-entry/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/jiqiren8812/houseplant-entry/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)

An entry for the make.fun bounty [One Line From a Houseplant That Has Given Up](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22): one English line, at most 160 characters, spoken by a houseplant that has given up on its owner, the watering schedule, and pretending the windowsill is fine.

## Why this line

The line was chosen from over twenty candidates (dry-soil archaeology, dropped leaves as a resignation letter, misting only when guests come, a moisture meter bought instead of water). The winner stacks three grievances only a houseplant can have — losing the sunny spot, losing the owner's soft voice, and being moved behind the new arrival — then lands the surrender in the last two words. Anyone who has ever bought a fresh plant while the old one faded in the corner should feel personally accused.

## How it works

`main.ts` (Node.js 22, standard library only, no network) writes the single line to `/output/entry.txt` as UTF-8, creating the output directory if needed. For local testing, set `MAKEFUN_OUTPUT_DIR` to override the output directory.

## Run

```sh
node main.ts
# or, locally:
MAKEFUN_OUTPUT_DIR=./out node main.ts
```
