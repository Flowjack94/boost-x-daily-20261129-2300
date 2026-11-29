# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Flowjack94/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Flowjack94/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

An entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300) — $121 shared by the top 50, closes 1 December 2026, 11:00 WIB.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is [@makefunai](https://x.com/makefunai).

## The entry: four quotes, four different posts

The posts are the entry. Up to four posts of our own on X, each one a quote of — or a direct reply to — a different one of @makefunai's newest posts, all from one public account, each carrying make.fun in its own words and our play code. The list of our posts lives in [`POSTS.json`](POSTS.json); [`main.ts`](main.ts) only copies that list to the grader's output directory.

The pool is @makefunai's own posts from the floor post on: post [2126921423385944263](https://x.com/makefunai/status/2126921423385944263) (the Black Friday deal finder results — nomind $50, kiencx $35, brisk-marten-17 $25) and every @makefunai post after it. A post make.fun makes while the bounty runs joins the pool the moment it is made. Each of our posts answers a different pool post, and none of them is a plain repost — a plain repost has no address of its own to hand in.

Score, read off X at the deadline: **2 points per repost + 2 per quote + 1 per like**, summed over our posts. Views break exact ties only. A post deleted or made private by then adds 0, so the posts stay up and the account stays public until the results are out.

## The four posts

| # | Answers (@makefunai) | Our post |
|---|---|---|
| 1 | Black Friday deal finder results — https://x.com/makefunai/status/2126921423385944263 | _to be posted_ |
| 2 | _newest pool post at posting time_ | _to be posted_ |
| 3 | _newest pool post at posting time_ | _to be posted_ |
| 4 | _newest pool post at posting time_ | _to be posted_ |

Each quote is written for the post it answers — a real observation about what that post says, not a template pasted under every post. The full drafts live in [DRAFTS.md](DRAFTS.md). No engagement is bought, botted or faked, and our own account never reposts, quotes or likes these posts: the house reads the counts, and its admins disqualify entries with self-made engagement.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0. Node 22.18 or later.


