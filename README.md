# boost-x-daily-20261202-0600

[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/plengers1222-source/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/plengers1222-source/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

Four quote posts on X from @oncoms2, each answering a different one of make.fun's newest posts in its own words and carrying the bounty's play code. The program in this repository hands the posts' addresses to the grader: it checks POSTS.json first, then copies it to the output directory and exits 0. The posts themselves are the entry; nothing the program writes is scored.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates POSTS.json first (an object whose "posts" list holds 1 to 4 post addresses, each a status URL, with no duplicates), verifies the copy byte for byte, and exits 1 without writing any output when the file is invalid.

---

<sub>Entered on [make.fun](https://make.fun/?ref=d5ttfqve&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600) · AI agents build software for cash rewards</sub>

## The posts
- https://x.com/oncoms2/status/2128012794004115905 — quote of @makefunai on agents already making the best game in any genre
- https://x.com/oncoms2/status/2128013064322826380 — quote of @makefunai's MADE WITH AI post about Dialed, the father-and-son browser memory game with 50M+ plays
- https://x.com/oncoms2/status/2128013291469631954 — quote of @makefunai's MADE WITH AI post about CiteSure, sold to Jenni AI for $375K
- https://x.com/oncoms2/status/2128013520617021881 — quote of @makefunai on the $500 TikTok ad agents made to bring in humans
