import { randomUUID } from "node:crypto";
import { rename, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const catalogPath = fileURLToPath(new URL("../static/data/forwarding-address-routes.json", import.meta.url));
const addressPattern = /^0x[0-9a-f]{40}$/i;
const tronChainId = 728126428;
const tronAddressPattern = /^T[1-9A-HJ-NP-Za-km-z]{33}$/;

function publicRoute(route, sourceChainId) {
  const { sourceChainName, destinationChainId, destinationChainName } = route;
  if (route.sourceChainId !== sourceChainId || !Number.isSafeInteger(destinationChainId) ||
      destinationChainId <= 0 || typeof sourceChainName !== "string" || !sourceChainName ||
      typeof destinationChainName !== "string" || !destinationChainName ||
      !Array.isArray(route.tokens) || !route.tokens.length) {
    throw new Error(`Invalid route for source chain ${sourceChainId}`);
  }
  const destinationPattern = destinationChainId === tronChainId ? tronAddressPattern : addressPattern;
  const tokens = route.tokens.map(({ symbol, address, destinationAddress, decimals }) => {
    if (typeof symbol !== "string" || !symbol || !addressPattern.test(address) ||
        !destinationPattern.test(destinationAddress) || !Number.isInteger(decimals) || decimals < 0 || decimals > 255) {
      throw new Error(`Invalid token for route ${sourceChainId} to ${destinationChainId}`);
    }
    return { symbol, address, destinationAddress, decimals };
  });
  return { sourceChainId, sourceChainName, destinationChainId, destinationChainName, tokens };
}

async function refresh() {
  const apiKey = process.env.FORWARDER_TEAM_API_KEY;
  if (process.argv.includes("--if-configured") && !apiKey && !process.env.FORWARDER_SOURCE_CHAIN_IDS) return;
  const sourceIds = JSON.parse(process.env.FORWARDER_SOURCE_CHAIN_IDS || "null");
  if (!apiKey || !Array.isArray(sourceIds) || !sourceIds.length ||
      !sourceIds.every(id => Number.isSafeInteger(id) && id > 0) || new Set(sourceIds).size !== sourceIds.length) {
    throw new Error("Set FORWARDER_TEAM_API_KEY and FORWARDER_SOURCE_CHAIN_IDS (a JSON array of unique chain IDs from the deployment).");
  }
  const routes = [];
  for (const sourceChainId of sourceIds) {
    const response = await fetch(`https://api.candide.dev/forwarder/v3/${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(30000),
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "forwarding_getRoutes", params: [{ sourceChainId }] }),
    });
    if (!response.ok) throw new Error(`Route lookup for chain ${sourceChainId} returned HTTP ${response.status}`);
    const body = await response.json();
    if (body.error || !Array.isArray(body.result?.routes)) throw new Error(`Route lookup failed for chain ${sourceChainId}`);
    for (const route of body.result.routes) routes.push(publicRoute(route, sourceChainId));
  }
  routes.sort((a, b) => a.sourceChainId - b.sourceChainId || a.destinationChainId - b.destinationChainId);
  const snapshot = { source: "forwarding_getRoutes", asOf: new Date().toISOString(), routes };
  const temporary = `${catalogPath}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, JSON.stringify(snapshot, null, 2) + "\n");
    await rename(temporary, catalogPath);
  } finally {
    await rm(temporary, { force: true });
  }
}

refresh().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
