# boltrpc-viem-starter

Quickstart for using [viem](https://viem.sh) with [BoltRPC](https://boltrpc.io) endpoints.
Includes basic queries, multi-network parallel calls, retry/failover, latency benchmarks.

## Setup

1. Get a BoltRPC API key: https://trial.boltrpc.io (free 2-week trial with unlimited RPS)
2. Clone this repo:
   ```
   git clone https://github.com/BoltRPC/boltrpc-viem-starter.git
   cd boltrpc-viem-starter
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Copy the env template:
   ```
   cp .env.example .env
   ```
5. Add your key to `.env`:
   ```
   BOLTRPC_AUTH=your_api_key_here
   ```

## Available scripts

```
npm start         # Basic: read latest block, read balance
npm run multi     # Parallel: query latest block across 7 networks at once
npm run failover  # Demo: retry config (3 retries, 10s timeout, exponential backoff)
npm run benchmark # Latency benchmark: 20 sequential calls, p50/p95 stats
```

## Endpoint format
BoltRPC EVM endpoints follow this pattern:
```
https://eu.endpoints.matrixed.link/rpc/{network}?auth=YOUR_API_KEY
```

Supported networks: ethereum, polygon, arbitrum, base, bsc, optimism, linea, scroll, avax, sonic, starknet, zksync, plus more.

## Learn more
- BoltRPC docs: https://boltrpc.io/docs
- viem with custom RPC guide: https://boltrpc.io/blog/how-to-use-viem-with-custom-rpc
- Multi-chain RPC guide: https://boltrpc.io/blog/multi-chain-rpc-guide
- RPC failover patterns: https://boltrpc.io/blog/rpc-failover-reliable-blockchain-infrastructure
- RPC load balancing: https://boltrpc.io/blog/rpc-load-balancing

## License
MIT
