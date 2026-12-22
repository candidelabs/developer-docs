---
slug: public-endpoints
title: Public Endpoints
description: Try Candide's EVM Bundler and Paymaster v4 or the Solana Paymaster without an API key.
image: /img/posters/voltaire-meta.png
authors: [sherif]
---

Candide's public endpoints let you try the **Bundler** and **Paymaster** on mainnets and testnets without an API key.

## Endpoint URL Format

### EVM

Use the same v4 URL for the Bundler and Paymaster. Replace `{CHAIN_ID}` with the network's numeric chain ID.

```
https://api.candide.dev/public/v4/{CHAIN_ID}
```

**Example (Sepolia Testnet - Chain ID 11155111):**

```
https://api.candide.dev/public/v4/11155111
```

Already using v3 on EVM? [Migrate to v4](/blog/paymaster-v4/#how-to-migrate) by **January 31, 2027**. Replace `/v3/` with `/v4/` and update any hardcoded [paymaster addresses](/wallet/technical-reference/deployments/#candide-paymaster-v4).

### Solana

The [Solana Paymaster API](/wallet/solana-paymaster/rpc-methods/) uses network names and keeps its v3 URLs.

```
https://api.candide.dev/public/v3/solana
https://api.candide.dev/public/v3/solana-devnet
```

## Supported Networks

See the list of [supported networks](/wallet/api/supported-networks/).

Public endpoints are available on these networks:

- **Mainnets:** Ethereum (1), Optimism (10), BnB Smart Chain (56), Gnosis (100), Polygon PoS (137), Worldchain (480), Base (8453), Plasma (9745), Arbitrum One (42161), Celo (42220), Avalanche C-Chain (43114)
- **Testnets:** Sepolia (11155111), Optimism Sepolia (11155420), Arbitrum Sepolia (421614), Base Sepolia (84532), Polygon Amoy (80002)

Other supported networks need an API key. A request for a network without a public endpoint returns `Unauthorized - public endpoint doesn't support this network`.

## Supported Methods

See the list of the [Bundler API](/wallet/bundler/rpc-methods/), [Paymaster API](/wallet/paymaster/rpc-methods/), and [Solana Paymaster API](/wallet/solana-paymaster/rpc-methods/).

## Rate Limit

To keep things running smoothly for everyone, we limit the number of requests you can make from a single IP address. If you send too many requests, you'll get a `Too Many Requests` error.

Need Higher Limits? For production use or higher rate limits, signup on [Candide's Dashboard](https://dashboard.candide.dev) to get your own Bundler and Paymaster URLs. See [API Keys & Endpoints](/wallet/api/authenticated-endpoints/) for the URL format and setup.
