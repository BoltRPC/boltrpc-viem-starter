// Basic quickstart: read latest block + balance via BoltRPC.
// Docs: https://boltrpc.io/blog/how-to-use-viem-with-custom-rpc

import { createPublicClient, http, formatEther } from "viem";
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

async function main() {
  const blockNumber = await client.getBlockNumber();
  console.log(`Latest Ethereum block: ${blockNumber}`);

  // Vitalik's address as example
  const address = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";
  const balance = await client.getBalance({ address });
  console.log(`Balance of ${address}: ${formatEther(balance)} ETH`);
}

main().catch(console.error);
