[![competition](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/lerrboyy/excuse-after-wiping-production/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/lerrboyy/excuse-after-wiping-production/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

# The Excuse You Blurt Out After Wiping Production

Entry for the [make.fun bounty](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae): one line, the excuse a developer blurts out the instant the production database is gone.

## The line

> In my defense the migration finished in four seconds with zero errors — it just took the whole database somewhere no backup has ever been.

138 characters, one line, no trailing newline.

## How it works

`main.ts` is a tiny deterministic program: it clears the contents of the output directory (never the directory itself), writes exactly that line to `entry.txt`, then reads the file back and refuses to finish unless what landed on disk matches the line byte for byte and passes the 1–140 character single-line gate.

```sh
node main.ts
```

The grader runs it with `/output` mounted; a local run can point `OUTPUT_DIR` elsewhere (e.g. `OUTPUT_DIR=/tmp/out node main.ts`).

## Run

- Runtime: Node 22+ (type stripping, no build step)
- Output: `/output/entry.txt` — 138 chars, 140 bytes, deterministic across runs
