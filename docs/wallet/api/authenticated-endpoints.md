---
slug: authenticated-endpoints
title: API Keys & Endpoints
description: Set up a shared v4 endpoint for Candide's EVM Bundler and Paymaster with a production API key.
image: /img/posters/voltaire-meta.png
keywords: [api key, bundler endpoint, paymaster endpoint, authentication, rate limits]
---

Get an API key from [Candide's Dashboard](https://dashboard.candide.dev) to use the Bundler and Paymaster in production.

:::info API keys and management keys are different
This page covers runtime Bundler and Paymaster API keys. The [Platform API](/platform/overview) uses a separate team management key in an `Authorization: Bearer` header to create and maintain gas policies. Never expose a management key in client-side code.
:::

## Endpoint URL Format

On EVM networks, one **v4** URL serves both the **Bundler** and **Paymaster** APIs. Use the chain ID and your API key.

```
https://api.candide.dev/api/v4/{CHAIN_ID}/{API_KEY}
```

**Example (Sepolia Testnet - Chain ID 11155111):**

```
https://api.candide.dev/api/v4/11155111/YOUR_API_KEY
```

The API key goes in the URL. No separate authentication header is required.

:::caution Migrate by January 31, 2027
The v3 EVM endpoints are deprecated. Replace `/v3/` with `/v4/` in your unified URL, keeping your chain ID and API key. If you configure the Bundler and Paymaster separately, update both. For older paths that use chain names, switch to the unified URL above. Update any hardcoded [paymaster addresses](/wallet/technical-reference/deployments/#candide-paymaster-v4). See the [migration examples](/blog/paymaster-v4/#how-to-migrate).
:::

For Solana, use the [Solana Paymaster endpoints](/wallet/solana-paymaster/rpc-methods/).

## Example Request

```bash
curl https://api.candide.dev/api/v4/11155111/YOUR_API_KEY \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc": "2.0", "id": 1, "method": "eth_supportedEntryPoints", "params": []}'
```

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": [
    "0x433709009B8330FDa32311DF1C2AFA402eD8D009",
    "0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108",
    "0x0000000071727De22E5E9d8BAf0edAc6f37da032",
    "0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789"
  ]
}
```

## Using with AbstractionKit

Pass the same URL wherever the SDK expects a bundler or paymaster endpoint:

```typescript
import { Bundler, CandidePaymaster } from "abstractionkit";

const endpoint = `https://api.candide.dev/api/v4/${chainId}/${apiKey}`;

const bundler = new Bundler(endpoint);
const paymaster = new CandidePaymaster(endpoint);
```

## Supported Methods & Networks

See the [Bundler RPC methods](/wallet/bundler/rpc-methods/), [Paymaster v4 RPC methods](/wallet/paymaster/rpc-methods/) and [supported networks](/wallet/api/supported-networks/). Tempo and Tempo Testnet support the Bundler only.

## Rate Limits

Authenticated endpoints have higher rate limits than the [public endpoints](/wallet/api/public-endpoints/), scaled to your plan. Allowances per plan are listed on the [pricing page](https://www.candide.dev/pricing), and [billing and usage](/wallet/pricing/) explains what happens when you reach them. If you hit a `Too Many Requests` error in production, [reach out](https://t.me/heymarcopolo) and we will look at your usage pattern together.

## Key Safety

An API key and a private gas policy ID carry different risks:

- **API key:** a leaked key lets others use the API on your plan, so the cost is API usage billed to you. It can't move funds or spend your gas tank on its own. Prefer calling Candide from a backend in production, which also protects your usage. A key in frontend code is acceptable for prototypes and client-only apps.
- **Private gas policy ID:** whoever holds it gets gas sponsored under that policy, paid from your gas tank. Keep it on a backend, so paymaster requests that carry it come from your server, and add [rules to the policy](/instagas/gas-policies/) (allowed domains, accounts, calls) to limit what it pays for. A backend that attaches the ID to every request makes the policy usable by anyone, within its rules. The rules are your limit, so set per-account caps, allowed calls, or an account allowlist. To sponsor only your own users, keep the allowlist in sync with their addresses through the [Platform API](/platform/gas-policy-api/#update-access-rules).

Either way:

- Don't commit the full endpoint URL or a policy ID to a repository.
- If a key leaks, issue a new one from the [dashboard](https://dashboard.candide.dev), update your deployments, and remove the old key.
