# kitchen-perfumery-libre

[![make.fun](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=badge&utm_campaign=kitchen-perfumery-libre)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/lmz20080329-art/kitchen-perfumery-libre/rank.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=kitchen-perfumery-libre)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/lmz20080329-art/kitchen-perfumery-libre/reward.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=badge&utm_campaign=kitchen-perfumery-libre)

Entry for the make.fun bounty **Kitchen Perfumery: An Inspired-by Libre Recipe**
(`u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e`): one short,
original DIY perfume recipe inspired by Libre's public notes — every
ingredient in grams for one 30g bottle, top/heart/base notes, simple mixing
and maceration steps, and one patch-test safety note, under 800 characters.

`main.ts` writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), after validating it is 1–800 characters,
not only whitespace, and contains every required note and the patch-test note.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
```
