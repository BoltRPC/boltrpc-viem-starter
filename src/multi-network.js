// Multi-network demo: fetch latest block across 7 chains in parallel.
// BoltRPC supports 20+ networks behind a single auth key.
// Docs: https://boltrpc.io/blog/multi-chain-rpc-guide

import { createPublicClient, http } from "viem";
import { mainnet, polygon, arbitrum, base, optimism, bsc, avalanche } from "viem/chains";
import "dotenv/config";

const AUTH = process.env.BOLTRPC_AUTH;
if (!AUTH) {
  console.error("Missing BOLTRPC_AUTH in .env. Get a key at https://trial.boltrpc.io");
  process.exit(1);
}

const networks = [
  { slug: "ethereum", chain: mainnet },
  { slug: "polygon", chain: polygon },
  { slug: "arbitrum", chain: arbitrum },
  { slug: "base", chain: base },
  { slug: "optimism", chain: optimism },
  { slug: "bsc", chain: bsc },
  { slug: "avax", chain: avalanche },
];

async function getLatestBlock({ slug, chain }) {
  const client = createPublicClient({
    chain,
    transport: http(`https://eu.endpoints.matrixed.link/rpc/${slug}?auth=${AUTH}`),
  });
  const block = await client.getBlockNumber();
  return { slug, block };
}

async function main() {
  console.log("Fetching latest blocks across networks in parallel...\n");
  const start = performance.now();
  const results = await Promise.all(networks.map(getLatestBlock));
  const elapsed = (performance.now() - start).toFixed(0);

  results.forEach(({ slug, block }) => {
    console.log(`${slug.padEnd(10)} -> block ${block}`);
  });
  console.log(`\nAll 7 networks fetched in ${elapsed}ms`);
}

main().catch(console.error);
