// Your Wallet's One-Line Yelp Review of Your Spending
// A worn-out wallet rates the person who keeps emptying it.
// Gate: /output/entry.txt, UTF-8, 1-199 characters, single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★☆☆☆ Five years in his back pocket: $14.99/mo for a meditation app he opens only to snooze it, a $38 burrito at 2 a.m., then I'm 'the problem' for being empty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
