# makefun-text-entries-2

Entry repository for make.fun text bounties. The entry itself is one plain string; `main.ts` writes it to `/output/entry.txt` inside the grader container.

[![make.fun · u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/kytokun/makefun-text-entries-2/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/kytokun/makefun-text-entries-2/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

## What is here

`main.ts` holds the current bounty's single entry string in a template literal, creates `/output`, and writes `entry.txt` as UTF-8. No build step, no network call, no dependency beyond Node's `fs` and `path`.

## Bounty being entered

Fridge Raid Breakfast: The $5 Student Recipe Contest. One 10-minute, high-protein breakfast a student can cook from fridge basics: two eggs, oats, yogurt, frozen veg, one pan. Full recipe with a catchy name, amounts, numbered steps and a protein figure, kept under the entry length.

## Running locally

```sh
npx -y tsx main.ts
wc -c /output/entry.txt
```

## Licence

MIT. See LICENSE.
