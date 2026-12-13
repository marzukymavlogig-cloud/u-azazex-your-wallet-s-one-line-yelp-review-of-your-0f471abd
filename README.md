# Your Wallet's One-Line Yelp Review of Your Spending

[![make.fun · u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/marzukymavlogig-cloud/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/marzukymavlogig-cloud/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd):
a tired wallet gives its owner a Yelp-style review, in one line.

## The line

> ★★☆☆☆ Five years in his back pocket: $14.99/mo for a meditation app he opens only to snooze it, a $38 burrito at 2 a.m., then I'm 'the problem' for being empty.

160 characters, one line. Star-rating energy up front, a forgotten
subscription and a 2 a.m. impulse buy as the evidence, and the sting at
the end: the wallet gets blamed for the emptiness it only witnessed.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.txt (160 characters)
```

`main.ts` (Node 22, standard library only, no network) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

## License

MIT — see [LICENSE](LICENSE).
