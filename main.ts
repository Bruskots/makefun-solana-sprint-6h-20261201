// FlowBreakout — entrypoint for the make.fun $2 Sprint: 6-Hour Solana Memecoin
// Paper-Trading Bot (pumpfun-replay/v2).
//
// The grader runs this file as `node /bot/main.ts` (Node 22 strips the types, so
// there is no build step and no dependency to install). The trading logic lives in
// strategy.ts; the wire protocol lives in the vendored SDK shim
// vendor/makefun-bot.ts, a byte-identical copy of the kit's sdk/ts/makefun-bot.ts,
// as that file's header instructs.
//
// The hello message arrives once and carries the run's seed, the 10 SOL capital,
// the position and order caps, the 2-slot latency and the fees; each batch after
// it carries one slot of universe events plus the marks and fills since the last
// one, and this bot answers each batch with the orders the strategy decides for
// that slot. On done the replay is over and the harness flattens any open
// position itself. Every decision is a pure function of the batches: no clock,
// no randomness, no environment reads, so the two grading executions agree.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onHello(_state) {
    // Nothing to precompute: the strategy builds its tape from the batches.
  },
  onBatch: (state, batch) => strategy.onBatch(state, batch),
  onDone(_state, _done) {
    // The replay is over; nothing left to decide.
  },
});
