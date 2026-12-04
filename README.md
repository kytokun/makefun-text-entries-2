# makefun-text-entries-2

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/kytokun/makefun-text-entries-2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/kytokun/makefun-text-entries-2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

## What is here

`main.ts` keeps this bounty's entry line in one string, makes `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, nothing beyond Node's `fs` and `path`.

## Bounty being entered

Sorry About the API Bill: the message an AI coding agent sends its human after burning the month's budget overnight. Under 20 words, and it has to read as a confession the developer can laugh at instead of a bill they have to pay.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
