// Latency benchmark: measure p50/p95 of getBlockNumber calls to BoltRPC.
// Useful for evaluating RPC providers under realistic conditions.

import { createPublicClient, http } from "viem";
import { mainnet } from "viem/chains";
import "dotenv/config";

const AUTH = process.env.BOLTRPC_AUTH;
if (!AUTH) {
  console.error("Missing BOLTRPC_AUTH in .env. Get a key at https://trial.boltrpc.io");
  process.exit(1);
}

const client = createPublicClient({
  chain: mainnet,
  transport: http(`https://eu.endpoints.matrixed.link/rpc/ethereum?auth=${AUTH}`),
});

const RUNS = 20;

async function measure() {
  const start = performance.now();
  await client.getBlockNumber();
  return performance.now() - start;
}

async function main() {
  console.log(`Benchmarking ${RUNS} sequential getBlockNumber calls to BoltRPC...\n`);

  const times = [];
  for (let i = 0; i < RUNS; i++) {
    const ms = await measure();
    times.push(ms);
    process.stdout.write(".");
  }
  console.log("\n");

  const sorted = [...times].sort((a, b) => a - b);
  const avg = times.reduce((a, b) => a + b, 0) / times.length;
  const p50 = sorted[Math.floor(sorted.length * 0.5)];
  const p95 = sorted[Math.floor(sorted.length * 0.95)];
  const min = sorted[0];
  const max = sorted[sorted.length - 1];

  console.log(`Avg:  ${avg.toFixed(1)} ms`);
  console.log(`P50:  ${p50.toFixed(1)} ms`);
  console.log(`P95:  ${p95.toFixed(1)} ms`);
  console.log(`Min:  ${min.toFixed(1)} ms`);
  console.log(`Max:  ${max.toFixed(1)} ms`);
}

main().catch(console.error);
