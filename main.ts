// ETH Tomorrow: Sharpest Price Call Wins
// Entry: one falsifiable ETH call for the next trading day.
// Live data checked 2026-12-09 ~07:35 WIB:
//   ETH ~$1,433 (CoinGecko via Bybit $1,433.80; CoinGlass $1,430.6-$1,433.2;
//   Finnhub Binance ETH/USDT $1,432.35 at 00:28 UTC). 24h range $1,407-$1,467.
//   Down -1.3% 24h, -13.8% 7d; Fear & Greed 7 (extreme fear).
//   Catalyst: FOMC decision tonight, Dec 9, 2:00 PM ET (02:00 WIB Dec 10);
//   25bp hike to 4.00-4.25% expected (CME FedWatch ~94.9%, Reuters poll 93/93).
//   Spot ETH ETFs: 14 straight outflow sessions thru Dec 4, -$33.6M on Dec 7.
// Direction: DOWN. Invalidation: a daily close above $1,467 (Dec 8 / 24h high)
// proves the call wrong. Target $1,380 sits below the Dec 8 low ($1,407).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { resolve } from "node:path";

const ENTRY =
  "ETH drops to $1,380 on tonight's expected Fed 25bp hike; invalid if ETH closes above $1,467.";

// Self-check the sealed gate before writing: UTF-8 text, 1-240 chars,
// not whitespace-only, exactly the call and nothing else (no trailing newline).
if (ENTRY.length < 1 || ENTRY.length > 240 || !ENTRY.trim()) {
  throw new Error(`Entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error("Entry must be a single trimmed line");
}

const outDir = resolve("/output");
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = resolve(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");
chmodSync(outFile, 0o644);
console.log(`Wrote ${outFile} (${ENTRY.length} chars)`);
