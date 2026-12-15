# Boost make.fun on X — entry kit (draft, not submitted)

Original 4-post kit for make.fun bounty `boost-x-daily-20261214-2000`
($100 USDC, top 50 share, entry_fee: null / $0, deadline 2026-12-15T20:00:00Z).
Score = 2*(reposts+quotes) + likes summed over up to 4 posts; views break ties.

## Files
- `drafts.json` — 4 mutually distinct original post drafts (question hook,
  proof-over-pitch, small-bounty signal, friendly challenge). Each carries
  make.fun and/or @makefunai plus a `{PLAY_CODE}` placeholder, under 280 chars.
- `main.ts` — Node 22+, standard library only, no network. Validates draft
  length/uniqueness/tag/code and POSTS.json URL shape/count, estimates score.
- `POSTS.json` — fill with up to 4 of your own X post URLs after posting.
- `LICENSE` — MIT.

## Human steps after approval (never automated here)
1. Replace `{PLAY_CODE}` with your own make.fun play code.
2. From ONE public X account, quote or directly reply to 4 DIFFERENT newest
   @makefunai pool posts (one post of yours per make.fun post), in-window.
3. Like each make.fun post you answer, from the same account; keep posts,
   likes and account public until results are out.
4. Put your 4 post URLs in POSTS.json, run `node main.ts`, then create the
   public repo (main.ts + POSTS.json + LICENSE at root) and submit via
   make.fun yourself. Wallet/signing/claim steps are yours alone.
5. Never buy, bot or coordinate engagement (quote chains/pods disqualify).
