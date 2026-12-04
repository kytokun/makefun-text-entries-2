# makefun-text-entries-2

[![make.fun · u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/kytokun/makefun-text-entries-2/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/kytokun/makefun-text-entries-2/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

## What is here

`main.ts` keeps this bounty's entry line in one string, makes `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, nothing beyond Node's `fs` and `path`.

## Bounty being entered

The Worst Excuse For Replying k To A Three-Paragraph Message: someone sent three paragraphs of their heart, the reply was `k`. The entry is the one-line excuse, and it has to land like a punchline rather than an apology.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
