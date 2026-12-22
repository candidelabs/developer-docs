---
slug: paymaster-v4
title: "Candide Paymaster v4"
description: Candide Paymaster v4 makes gas sponsorship and ERC-20 fee payments safer and more efficient. Switch your Paymaster and Bundler endpoints to v4 by January 31, 2027.
image: "/img/posters/paymaster-v4.jpg"
authors: [marc]
tags: [paymaster, bundler, erc-20]
---

# Candide Paymaster v4

![USDC, USDS, USDT, DAI, EURe and a gas pump orbit the Candide InstaGas wordmark.](/img/posters/paymaster-v4.svg)

Candide Paymaster v4 is live. It gives apps a safer, more efficient way to sponsor gas or let users pay transaction fees with ERC-20 tokens.

**v3 is deprecated.** Please switch your Paymaster and Bundler endpoints to `/v4/` by **January 31, 2027**.

<!-- truncate -->

## What’s new in v4

- **No unlimited token approvals.** The paymaster rejects excessive ERC-20 approvals, including unlimited approvals a user grants by mistake.
- **More precise gas estimates.** The paymaster sets gas limits based on the token and the type of sponsorship.
- **Stronger payment guarantees.** If the ERC-20 gas payment fails, the transaction automatically reverts.
- **Simpler multichain integrations.** For each EntryPoint version, you can use one paymaster address across all 12 mainnets and 5 testnets.

## How to migrate

**Replace `/v3/` with `/v4/`** in your unified EVM endpoint URL. Keep your chain ID and API key. The [Bundler](/wallet/bundler/rpc-methods/) shares the same URL as the [Paymaster](/wallet/paymaster/rpc-methods/), so if you configure them separately, update both.

**Sepolia with an API key**

```diff
- https://api.candide.dev/api/v3/11155111/YOUR_API_KEY
+ https://api.candide.dev/api/v4/11155111/YOUR_API_KEY
```

**Public Sepolia endpoint**

```diff
- https://api.candide.dev/public/v3/11155111
+ https://api.candide.dev/public/v4/11155111
```

There are **no breaking API changes**. Your existing RPC calls work as before. Only the paymaster contract addresses change.

## Candide Paymaster v4 contract addresses

If your app reads the paymaster address from the API, it picks up the new address automatically. If you use AbstractionKit’s [`decodeTokenQuote`](/wallet/abstractionkit/paymaster/#decodetokenquote), check that your SDK recognizes v4 addresses. AbstractionKit v2.1.0 omits them from its built-in list.

**If your app hardcodes a paymaster address**, replace it with the v4 address for your current EntryPoint version. Check your allowlists and any code that sets the spender for ERC-20 approvals.

| EntryPoint | Paymaster address |
| --- | --- |
| v0.6 | `0xCAD1deF0AA5cb55B1B9496012772f51a3153df46` |
| v0.7 | `0xcad1De654b0e902FC0213775ddfbee4596A7df47` |
| v0.8 | `0xCaD1de98554447cC08779830D9513B9d96A9aF48` |
| v0.9 | `0xCaD1DE79f813CC0D724821cA165d042a669e6F49` |
