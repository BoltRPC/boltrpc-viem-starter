// Failover demo: viem's http transport with retry + timeout config.
// Production apps should always set retry behavior on the transport layer.
// Docs: https://boltrpc.io/blog/rpc-failover-reliable-blockchain-infrastructure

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
  transport: http(`https://eu.endpoints.matrixed.link/rpc/ethereum?auth=${AUTH}`, {
    retryCount: 3,
    retryDelay: 200,    // ms base delay; viem applies exponential backoff
    timeout: 10_000,    // 10s timeout per request
  }),
});

async function main() {
  console.log("Demonstrating viem retry + timeout config...\n");
  console.log("Config: 3 retries, 200ms base delay (exponential backoff), 10s timeout\n");

  const start = Date.now();
  const blockNumber = await client.getBlockNumber();
  const elapsed = Date.now() - start;

  console.log(`Latest block: ${blockNumber} (fetched in ${elapsed}ms)`);
  console.log("\nIf the request had failed, viem would retry up to 3 times before throwing.");
}

main().catch(err => {
  console.error("\nFailed after all retries:", err.message);
  process.exit(1);
});
