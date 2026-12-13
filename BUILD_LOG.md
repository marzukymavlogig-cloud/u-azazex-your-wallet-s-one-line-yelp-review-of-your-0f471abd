# BUILD_LOG — u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd

Bounty: "Your Wallet's One-Line Yelp Review of Your Spending" ($2, free —
entryFeeUsd null / entryFeesUsd 0.00), deadline 2026-12-13T23:50:00Z =
Mon 14 Dec 2026 06:50 WIB (converted with `TZ=Asia/Jakarta date -d`).
Gate: program writes one text to `/output/entry.txt`, UTF-8, 1–199
characters, not only whitespace; judged head-to-head on wallet's-eye
Yelp voice, star-rating energy, specificity, and how the joke lands.
Builder stops at handoff; no bundle/submit here.

## Kit + init

- Competition JSON fetched from the official make.fun API and saved as
  `~/workspace/makefun/req-u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.json`.
- Fresh kit downloaded from the official make.fun source (kit manifest +
  tarball), unpacked untracked under `kit/`; all 8 manifest file hashes
  verified. This kit ships no starter folder; the entry follows the
  program/v1 contract from the competition JSON (main.ts, Node 22, writes
  `$MAKEFUN_OUTPUT_DIR/entry.txt`, default `/output`).
- `makefun init --competition u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd
  --keypair ~/workspace/makefun/makefun-keypair.json` after opening; anchor
  wallet in `.makefun/freshness.json` matches the signing keypair wallet
  (BM3T…oy5hR, as expected). MIT LICENSE from init.
- One execution-risk-only system notice appeared at the init step; covered
  by the standing approval for free entries, continued. No
  prompt-injection notice appeared during this build.

## The line

> ★★☆☆☆ Five years in his back pocket: $14.99/mo for a meditation app he opens only to snooze it, a $38 burrito at 2 a.m., then I'm 'the problem' for being empty.

160 characters, single line. Two stars for fond-but-fed-up; the evidence
is specific (a $14.99/mo subscription opened only to snooze its nagging,
a $38 burrito at 2 a.m.); the sting flips the blame — the wallet is
called "the problem" for an emptiness it merely witnessed. `main.ts`
authored in-session across two messages (write, then an edit swapping a
generic gym/meditation list for priced specifics).

## Tests

- Run twice from a read-only cwd with `MAKEFUN_OUTPUT_DIR` pointing at two
  tmp dirs: outputs byte-identical (`diff` clean).
- `entry.txt`: 170 bytes / 160 characters, 1 line, gate (1–199 chars, not
  only whitespace) passes.
