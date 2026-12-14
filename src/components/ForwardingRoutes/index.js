import React from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import useBrokenLinks from "@docusaurus/useBrokenLinks";
import useIsBrowser from "@docusaurus/useIsBrowser";
import catalog from "@site/static/data/forwarding-address-routes.json";
import styles from "./styles.module.css";

const chainImages = { 1: "1.png", 10: "10.png", 56: "56.png", 137: "137.png", 4217: "4217.png", 8453: "8453.png", 9745: "9745.svg", 42161: "42161.png", 728126428: "728126428.svg" };
const tokenImages = {
  USDC: "usdc-logo.svg", "USDC.e": "usdc-logo.svg", USDT: "usdt-logo.svg",
  "B-USDT": "usdt-logo.svg", "USDT-OP": "usdt-logo.svg", BUSDT: "busdt-logo.png",
  USDT0: "usdt0.png", XAUT0: "xaut-tether-gold-logo.svg", pathUSD: "pathusd.png",
};

function chainName(name) {
  return name === "bsc" ? "BNB Smart Chain" : name.charAt(0).toUpperCase() + name.slice(1);
}

function Asset({ label, file, folder }) {
  return (
    <span className={styles.asset}>
      {file && <img alt="" width="20" height="20" src={`/img/${folder}/${file}`} />}
      <span>{label}</span>
    </span>
  );
}

const destinations = new Map();
const symbols = new Map();
function tokenKey(id, address) {
  return `${id}:${address.toLowerCase()}`;
}
// Tron is a destination only, so its token never appears as a source token in the catalog.
symbols.set(tokenKey(728126428, "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t"), "USDT");
for (const route of catalog.routes) {
  if (!destinations.has(route.destinationChainId)) {
    destinations.set(route.destinationChainId, { id: route.destinationChainId, name: chainName(route.destinationChainName), routes: [] });
  }
  destinations.get(route.destinationChainId).routes.push(route);
  for (const token of route.tokens) {
    symbols.set(tokenKey(route.sourceChainId, token.address), token.symbol);
  }
}
const chains = [...destinations.values()].sort((a, b) => a.name.localeCompare(b.name));
for (const chain of chains) {
  chain.routes.sort((a, b) => chainName(a.sourceChainName).localeCompare(chainName(b.sourceChainName)));
}

function RouteTable({ chain }) {
  const anchor = `chain-${chain.id}`;
  useBrokenLinks().collectAnchor(anchor);
  return (
    <section className={styles.panel} id={anchor}>
      <h2>{`Receive on ${chain.name}`}</h2>
      <p className={styles.meta}>{`Chain ID ${chain.id} · ${chain.routes.length} deposit network${chain.routes.length === 1 ? "" : "s"}`}</p>
      <table className={styles.routes} aria-label={`Deposit and receive tokens for ${chain.name}`}>
        <thead><tr><th scope="col">Deposit from</th><th scope="col">Deposit token</th><th scope="col">Receive token</th></tr></thead>
        {chain.routes.map(route => (
          <tbody key={route.sourceChainId}>
            {route.tokens.map((token, index) => {
              const output = symbols.get(tokenKey(chain.id, token.destinationAddress));
              return (
                <tr key={`${token.address}-${token.destinationAddress}`}>
                  {index === 0 && (
                    <th scope="rowgroup" rowSpan={route.tokens.length}>
                      <Asset label={chainName(route.sourceChainName)} folder="networks" file={chainImages[route.sourceChainId]} />
                      {" "}<span className={styles.chainId}>{`ID ${route.sourceChainId}${route.sourceChainId === chain.id ? " · Same chain" : ""}`}</span>
                    </th>
                  )}
                  <td><Asset label={token.symbol} folder="tokens" file={tokenImages[token.symbol]} /></td>
                  <td>{output ? <Asset label={output} folder="tokens" file={tokenImages[output]} /> : <code>{token.destinationAddress}</code>}</td>
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
    </section>
  );
}

export default function ForwardingRoutes() {
  const { hash } = useLocation();
  const isBrowser = useIsBrowser();
  const selected = chains.find(chain => hash === `#chain-${chain.id}`) ?? chains[0];
  if (!selected) return <p>No routes were listed in the latest catalog.</p>;
  return (
    <>
      <nav className={styles.picker} aria-label="Choose a destination chain">
        <span className={styles.label}>Destination chain</span>
        <div className={styles.choices}>
          {chains.map(chain => (
            <Link key={chain.id} to={`#chain-${chain.id}`} aria-current={chain === selected ? "true" : undefined}>
              <Asset label={chain.name} file={chainImages[chain.id]} folder="networks" />
            </Link>
          ))}
        </div>
      </nav>
      {(isBrowser ? [selected] : chains).map(chain => <RouteTable key={chain.id} chain={chain} />)}
    </>
  );
}
