// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun bounty u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// Writes the entry to /output/entry.txt: ONE specific Bitcoin price in USD
// for tomorrow, plus ONE sentence of reasoning. Nothing else is scored.
//
// The call (grounded in the market on 6 December 2026, ~14:00 UTC):
//   - Bitcoin closed 5 Dec at $43,078.71 after a liquidation flush.
//   - On 6 Dec it traded between $41,987.84 and $47,314.31 and stood at
//     $45,917.77 at 14:01 UTC, up 8.18% on the day.
//   - The flush low was $41,988; the session reclaimed the $45,500 open
//     (5 Dec open) and pushed toward the $47,314 intraday high.
//   - Tomorrow's close: the relief bounce carries on toward that high,
//     but the -37.78% one-month slide caps it below $47,000.
//   - Call: $46,400.

import { mkdirSync, writeFileSync } from "node:fs";

const PRICE_USD = 46400;

const REASON =
  "After the flush to $41,988, buyers reclaimed the $45,500 open and pushed toward the $47,314 intraday high, so the relief bounce carries tomorrow's close to $46,400.";

const ENTRY = `Bitcoin: $${PRICE_USD.toLocaleString("en-US")} tomorrow. ${REASON}`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
// Fail loudly instead of shipping an entry the sealed scorer would void.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(ENTRY);
