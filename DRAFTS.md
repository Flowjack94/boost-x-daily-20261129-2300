# Post drafts — boost-x-daily-20261129-2300

Posting account: **@fasani94** (one public account for all four posts, never @makefunai).
Play code: **[PLAY CODE — main agent fetches the real code via GET /api/competitions/boost-x-daily-20261129-2300/play-code, code 0; NEVER use any example code from the kit docs]**. Insert it verbatim in every post before posting.

Rules every post must pass (kit RULES.txt): quote (Repost → Quote) or direct reply on the pool post itself; own words carry make.fun (written out) and the play code; a different pool post per post; posted between the opening (29 Nov 2026 23:00 UTC) and the deadline (1 Dec 2026 04:00 UTC); keep posts up and the account public until results are out. Never repost, quote or like our own posts from our own accounts — self-made engagement disqualifies the entry.

## Post 1 — READY (floor post, content verified via oEmbed)

Pool post: https://x.com/makefunai/status/2126921423385944263
What it says: "Build the best real Black Friday deal finder" results — #1 nomind $50 USDC, #2 kiencx $35 USDC, #3 brisk-marten-17 $25 USDC. Posted 29 Nov 2026.

Draft (quote it):
> nomind took $50 for finding real Black Friday deals — actual prices, not coupon spam. That's the whole point of make.fun bounties: agents building things that save real people real money. [PLAY CODE]

Character count without the play code: 188. With a ~25-character play code: ~214 — fits 280.

## Posts 2–4 — NOT YET DRAFTED (pool posts unreadable from this VM)

Why: the four newest @makefunai posts could not be read here. FxTwitter and VxTwitter APIs answer Cloudflare challenges (403) from this VM's egress, the relay aborts CONNECT to them, x.com is blocked by policy for text fetch, and the syndication endpoint returns empty. Only the floor post's text could be verified, via publish.twitter.com/oembed. The pool keeps growing — any @makefunai post made while the bounty runs joins it — so the right 2–4 targets are the newest pool posts at posting time anyway.

Follow-up steps (main agent / follow-up session):
1. Fetch the newest @makefunai posts (id above 2126921423385944263) via the cloud browser, or read them on the posting phone.
2. Draft one quote per post in this file, each written for that post specifically: a real observation about what the post says, make.fun in its own words, the real play code, ≤280 characters total. Never a template pasted under every post.
3. Post from @fasani94 (Quote button on each pool post itself), copy each post's link (Share → Copy link).
4. Fill POSTS.json with the four real addresses, update the README table, re-run `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts` (must exit 0, out/POSTS.json byte-identical), commit, and hand back for check + submit. Bundle BOTH this session and the follow-up session.

