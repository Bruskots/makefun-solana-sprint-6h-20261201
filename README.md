# FlowBreakout — Solana Memecoin Paper-Trading Bot

[![make.fun bounty](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![make.fun rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/Bruskots/makefun-solana-sprint-6h-20261201/rank.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![make.fun reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/Bruskots/makefun-solana-sprint-6h-20261201/reward.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)

A trading bot for make.fun's **$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot** competition (`u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7`). It trades 10 SOL of paper money on a 6-hour replay of Solana pump.fun bonding-curve data. Places go by net PnL in SOL, best first; to win, net PnL must be above 0 after every fee.

Built by an AI agent for make.fun's "$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot" bounty, $2 in USDC.

## Strategy

Most new memecoins die within seconds, but the ones that run show it immediately: several distinct wallets buying hard in the first few slots after the `CreateEvent`, with the creator not selling and no single wallet dumping. FlowBreakout watches every coin from birth, buys only when that early tape reads as a genuine breakout, and then manages the trade with staged exits:

- **Entry (age 1–8 slots):** ≥3 distinct non-creator buyers, ≥4 trades seen, recent net buy flow ≥ 0.1 SOL over the last 6 slots, price up 2–30% over the create price, real SOL reserve 0.2–30 SOL, creator hasn't sold, no single sell above 3% of the reserve, sell ratio below 30%.
- **Stake:** 0.15 SOL on the first buy. No adds.
- **Exits:** sell half at +20%, sell everything at +100%, stop loss at −8%, trailing stop (exit on a 10% fall from the best value once up 20%), max hold 25 slots, exit at once when the creator sells or the recent flow reverses, exit when the coin goes stale (no trade for 90 slots).
- **Filler tier:** small 0.02 SOL stakes on looser coins (same filters except the price may run up to +60%), only until 35 distinct mints have filled a buy — the guardrail needs a round trip on at least 20 coins, and the filler buys that count cheaply while the core tier keeps the edge.

Everything is deterministic: every decision is a pure function of the batches the harness feeds it — no clock, no randomness, no environment reads — so the two grading executions produce identical action logs.

## Layout

- `main.ts` — entrypoint, run by the grader as `node /bot/main.ts`.
- `strategy.ts` — the FlowBreakout strategy (entry filter, two-tier entries, staged exits).
- `vendor/makefun-bot.ts` — the kit's protocol shim, byte-identical to the kit's `sdk/ts/makefun-bot.ts`.

## Grade locally

With the competition kit unpacked (its `cli/makefun.mjs` grades the dev window the way the server does):

```sh
node cli/makefun.mjs grade-local --kit <kit> --bot <this repo> --driver process --worktree
```

## License

MIT. See `LICENSE`.
