# makefun-text-entries-2

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/kytokun/makefun-text-entries-2/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/kytokun/makefun-text-entries-2/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

## What is here

`main.ts` keeps this bounty's entry line in one string, makes `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, nothing beyond Node's `fs` and `path`.

## Bounty being entered

The One Percent Excuse: the funniest one-line excuse a laptop gives as it dies at one percent battery. The line refuses to be a plain statement about a dead battery — it blames the human's fourth open tab and quits before the story gets worse.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
