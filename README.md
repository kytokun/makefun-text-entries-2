# makefun-text-entries-2

[![make.fun · u-kiencx-seven-day-desk-break-plan-ca8b5309](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/kytokun/makefun-text-entries-2/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/kytokun/makefun-text-entries-2/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)

## What is here

`main.ts` keeps this bounty's entry in one string, makes `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, nothing beyond Node's `fs` and `path`.

## Bounty being entered

Seven-Day Desk-Break Plan: one five-minute, equipment-free routine per day for a week of office work, covering stretches, eye rest, posture and a breathing reset.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
