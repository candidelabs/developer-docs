/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  // By default, Docusaurus generates a sidebar from the docs folder structure

  // But you can create a sidebar manually
  aaSideBar: ["account-abstraction/intro"],
  forwardingAddressSideBar: [
    {
      type: "category",
      label: "Forwarding Address",
      className: "category-not-collapsible",
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: "doc",
          id: "forwarding-address/overview",
          label: "Overview"
        },
        {
          type: "doc",
          id: "forwarding-address/supported-chains-and-tokens",
          label: "Supported Chains and Tokens"
        },
        {
          type: "doc",
          id: "forwarding-address/forwarder-policies",
          label: "Forwarder Policies"
        },
        {
          type: "category",
          label: "Guides",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "forwarding-address/accept-usdt-usdc-deposits",
              label: "Accept USDT and USDC"
            },
            {
              type: "doc",
              id: "forwarding-address/deposits-without-connecting-a-wallet",
              label: "Deposits Without a Wallet"
            },
            {
              type: "doc",
              id: "forwarding-address/integration-guide",
              label: "Integration Guide"
            },
          ],
        },
        {
          type: "doc",
          id: "forwarding-address/api-reference",
          label: "API Reference"
        },
      ],
    },
  ],
  infraSideBar: [
    {
      type: "category",
      label: "Bundler & Paymaster",
      className: "category-not-collapsible",
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: "doc",
          id: "wallet/api/supported-networks",
          label: "Supported Networks"
        },
        {
          type: "doc",
          id: "wallet/api/authenticated-endpoints",
          label: "API Keys & Endpoints"
        },
        {
          type: "doc",
          id: "wallet/api/public-endpoints",
          label: "Public Endpoints"
        },
        {
          type: "doc",
          id: "wallet/pricing",
          label: "Billing and Usage"
        },
        {
          type: "doc",
          id: "wallet/api/reliability",
          label: "Reliability & Monitoring"
        },
      ],
    },
    {
      type: "category",
      label: "Bundler",
      className: "category-not-collapsible",
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: "doc",
          id: "wallet/bundler/rpc-methods",
          label: "RPC Methods"
        },
      ],
    },
    {
      type: "category",
      label: "Paymaster",
      className: "category-not-collapsible",
      collapsible: false,
      items: [
        {
          type: "doc",
          id: "wallet/paymaster/rpc-methods",
          label: "EVM RPC Methods"
        },
        {
          type: "doc",
          id: "wallet/paymaster/rpc-methods-v07",
          label: "EVM RPC Methods (EntryPoint v0.7)"
        },
        {
          type: "doc",
          id: "wallet/paymaster/rpc-methods-v06",
          label: "EVM RPC Methods (EntryPoint v0.6)"
        },
        {
          type: "doc",
          id: "wallet/solana-paymaster/rpc-methods",
          label: "Solana RPC Methods"
        },
      ],
    },
    {
      type: "category",
      label: "Error Codes",
      className: "category-not-collapsible",
      collapsible: false,
      collapsed: false,
      items: [
        {
          type: "category",
          label: "Bundler Error Codes",
          collapsed: true,
          link: {
            type: "doc",
            id: "wallet/technical-reference/bundler-error-codes",
          },
          items: [
            {
              type: "doc",
              id: "wallet/technical-reference/-32500-transaction-rejected-by-entrypoint-simulation",
              label: "-32500"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32501-transaction-rejected-by-paymaster",
              label: "-32501"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32502-transaction-rejected-by-opcode-validation",
              label: "-32502"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32503-useroperation-out-of-time-range",
              label: "-32503"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32504-paymaster-or-aggregator-throttled-or-banned",
              label: "-32504"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32505-stake-or-delay-too-low",
              label: "-32505"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32506-unsupported-aggregator",
              label: "-32506"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32507-invalid-siganture",
              label: "-32507"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32508-paymaster-balance-too-low",
              label: "-32508"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32521-transaction-reverted",
              label: "-32521"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/-32602-invalid-useroperation",
              label: "-32602"
            },
          ],
        },
        {
          type: "category",
          label: "Entrypoint Error Codes",
          collapsed: true,
          link: {
            type: "doc",
            id: "wallet/technical-reference/entrypoint-error-codes",
          },
          items: [
            {
              type: "doc",
              id: "wallet/technical-reference/aa10-sender-already-constructed",
              label: "AA10"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa13-initCode-failed-or-oog",
              label: "AA13"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa14-initcode-must-return-sender",
              label: "AA14"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa15-initcode-must-create-sender",
              label: "AA15"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa20-account-not-deployed",
              label: "AA20"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa21-didnt-pay-prefund",
              label: "AA21"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa22-expired-or-not-due",
              label: "AA22"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa23-reverted-or-oog",
              label: "AA23"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa24-signature-error",
              label: "AA24"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa25-invalid-account-nonce",
              label: "AA25"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa26-over-verificationgaslimit",
              label: "AA26"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa27-outside-valid-block-range",
              label: "AA27"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa30-paymaster-not-deployed",
              label: "AA30"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa31-paymaster-deposit-too-low",
              label: "AA31"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa32-paymaster-expired-or-not-due",
              label: "AA32"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa33-reverted-or-oog",
              label: "AA33"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa34-signature-error",
              label: "AA34"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa35-malformed-paymaster-data",
              label: "AA35"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa36-over-paymasterverificationgaslimit",
              label: "AA36"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa37-paymaster-block-range",
              label: "AA37"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa40-over-verificationgaslimit",
              label: "AA40"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa41-too-little-verificationgas",
              label: "AA41"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa50-postop-reverted",
              label: "AA50"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa51-prefund-below-actualgascost",
              label: "AA51"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa93-invalid-paymasteranddata",
              label: "AA93"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa94-gas-values-overflow",
              label: "AA94"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa95-out-of-gas",
              label: "AA95"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa98-invalid-paymaster",
              label: "AA98"
            },
            {
              type: "doc",
              id: "wallet/technical-reference/aa99-initcode-too-small",
              label: "AA99"
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Self-hosting",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "wallet/bundler/erc-4337-intro",
          label: "ERC-4337 Intro"
        },
        {
          type: "doc",
          id: "wallet/bundler/installation",
          label: "Install Bundler"
        }
      ]
    },
  ],
  pluginsSideBar: [
    {
      type: "category",
      label: "Account Recovery",
      collapsible: false,
      className: "category-not-collapsible",
      items: [
        {
          type: "doc",
          id: "wallet/plugins/recovery-with-guardians",
          label: "Overview"
        },
        {
          type: "category",
          label: "Personal Guardians",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "wallet/plugins/how-to-add-a-guardian",
              label: "Add a Guardian"
            },
            {
              type: "doc",
              id: "wallet/plugins/recovery-flow-guide",
              label: "Recovery Flow"
            },
          ],
        },
        {
          type: "category",
          label: "Email / SMS Recovery",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "wallet/plugins/add-candide-guardian",
              label: "Enable Email / SMS Recovery"
            },
            {
              type: "doc",
              id: "wallet/plugins/recover-account-candide-guardian",
              label: "Recovery Flow"
            },
          ],
        },
        {
          type: "doc",
          id: "wallet/plugins/recovery-alerts-guide",
          label: "Set Up Recovery Alerts"
        },
        {
          type: "category",
          label: "SDK Reference",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "wallet/plugins/recovery-module-reference",
              label: "Module"
            },
            {
              type: "doc",
              id: "wallet/plugins/recovery-service-sdk-reference",
              label: "Service"
            },
          ],
        },
        {
          type: "category",
          label: "Service API",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "wallet/recovery/overview",
              label: "Overview"
            },
            {
              type: "category",
              label: "API Reference",
              collapsed: true,
              items: [
                {
                  type: "doc",
                  id: "wallet/recovery/ux-api",
                  label: "Recovery Requests"
                },
                {
                  type: "doc",
                  id: "wallet/recovery/account-lookups",
                  label: "Recovery Request Lookups"
                },
                {
                  type: "doc",
                  id: "wallet/recovery/alerts",
                  label: "Alerts"
                },
                {
                  type: "doc",
                  id: "wallet/recovery/auth-api",
                  label: "Email / SMS Recovery"
                },
                {
                  type: "doc",
                  id: "wallet/recovery/find-accounts",
                  label: "Find Accounts by Email or Phone"
                },
                {
                  type: "doc",
                  id: "wallet/recovery/undeployed-accounts",
                  label: "Undeployed Accounts"
                },
                {
                  type: "doc",
                  id: "wallet/recovery/signing",
                  label: "Signing Requests"
                },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Passkeys",
      collapsible: false,
      className: "category-not-collapsible",
      items: [
        {
          type: "doc",
          id: "wallet/plugins/passkeys",
          label: "Passkeys"
        },
      ],
    },
    {
      type: "category",
      label: "Allowance",
      collapsible: false,
      className: "category-not-collapsible",
      items: [
        {
          type: "doc",
          id: "wallet/plugins/allowance",
          label: "Allowance Guide"
        },
        {
          type: "doc",
          id: "wallet/plugins/allowance-reference",
          label: "SDK Reference"
        },
        {
          type: "doc",
          id: "wallet/plugins/allowance-migration",
          label: "v1.0.0 Migration Guide"
        },
      ],
    },
  ],
  walletSideBar: [
    {
      type: "doc",
      id: "wallet/intro",
      label: "Intro to Candide"
    },
    {
      type: "category",
      label: "Getting Started",
      collapsible: false,
      className: "category-not-collapsible",
      items: [
        {
          type: "doc",
          id: "wallet/guides/getting-started",
          label: "Send Your First Transaction"
        },
      ],
    },
    {
      type: "category",
      label: "Concepts",
      collapsible: false,
      className: "category-not-collapsible",
      items: [
        {
          type: "doc",
          id: "account-abstraction/intro",
          label: "Account Abstraction"
        },
        {
          type: "doc",
          id: "wallet/principles",
          label: "Principles"
        },
      ],
    },
    {
      type: "category",
      label: "Guides",
      collapsible: false,
      className: "category-not-collapsible",
      items: [
        {
          type: "doc",
          id: "wallet/guides/authentication",
          label: "Signers and Custody"
        },
        {
          type: "doc",
          id: "wallet/guides/multisig",
          label: "Set Up Multisig"
        },
        {
          type: "category",
          label: "Chain Abstraction",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "wallet/guides/chain-abstraction-overview",
              label: "Overview"
            },
            {
              type: "doc",
              id: "wallet/guides/chain-abstraction-getting-started",
              label: "Getting Started"
            },
          ],
        },
        {
          type: "doc",
          id: "wallet/guides/signing",
          label: "Sign Messages"
        },
        {
          type: "doc",
          id: "wallet/guides/simulate-transaction",
          label: "Simulate Transaction"
        },
        {
          type: "doc",
          id: "wallet/guides/onchain-identifiers",
          label: "Add Onchain Tracking"
        },
        {
          type: "doc",
          id: "wallet/guides/recover-funds-wrong-network",
          label: "Recover Wrong-Network Funds"
        },
        {
          type: "doc",
          id: "wallet/guides/walkaway-guide",
          label: "Run Without Candide"
        },
      ],
    },
    {
      type: "category",
      label: "Upgrade EOAs (EIP-7702)",
      collapsible: false,
      className: "category-not-collapsible",
      items: [
        {
          type: "category",
          label: "Calibur Account",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "wallet/guides/getting-started-calibur",
              label: "Quickstart"
            },
            {
              type: "doc",
              id: "wallet/guides/calibur-passkeys",
              label: "Passkeys"
            },
            {
              type: "doc",
              id: "wallet/guides/calibur-key-management",
              label: "Key Management"
            },
          ],
        },
        {
          type: "category",
          label: "Simple Account",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "wallet/guides/getting-started-eip-7702",
              label: "Quickstart"
            },
            {
              type: "doc",
              id: "wallet/guides/send-gasless-eip-7702",
              label: "Gasless Transactions"
            },
            {
              type: "doc",
              id: "wallet/guides/pay-gas-in-erc20-eip-7702",
              label: "Gas in ERC-20"
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "SDK Reference",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "wallet/abstractionkit/introduction",
          label: "Why AbstractionKit"
        },
        {
          type: "category",
          label: "Safe Account",
          collapsed: true,
          link: { type: "doc", id: "wallet/abstractionkit/safe-account" },
          items: [
            {
              type: "doc",
              id: "wallet/abstractionkit/safe-unified-account",
              label: "Safe Unified Account"
            },
            {
              type: "doc",
              id: "wallet/abstractionkit/safe-unified-account-multichain",
              label: "Unified Account Multichain Signing"
            },
            {
              type: "doc",
              id: "wallet/abstractionkit/safe-account-signing",
              label: "Transactions and Signing"
            },
            {
              type: "doc",
              id: "wallet/abstractionkit/safe-account-management",
              label: "Setup, Owners and Modules"
            },
            {
              type: "doc",
              id: "wallet/abstractionkit/safe-account-v3",
              label: "Safe Account V3"
            },
            {
              type: "doc",
              id: "wallet/abstractionkit/safe-account-v2",
              label: "Safe Account V2"
            },
          ],
        },
        {
          type: "category",
          label: "Simple 7702 Account",
          collapsed: true,
          link: { type: "doc", id: "wallet/abstractionkit/simple-7702-account" },
          items: [
            {
              type: "doc",
              id: "wallet/abstractionkit/simple-7702-account-v09",
              label: "EntryPoint v0.9"
            },
            {
              type: "doc",
              id: "wallet/abstractionkit/simple-7702-account-v08",
              label: "EntryPoint v0.8"
            },
          ],
        },
        {
          type: "category",
          label: "Calibur Account",
          collapsed: true,
          link: { type: "doc", id: "wallet/abstractionkit/calibur-account" },
          items: [
            {
              type: "doc",
              id: "wallet/abstractionkit/calibur-account-keys",
              label: "Key Management"
            },
            {
              type: "doc",
              id: "wallet/abstractionkit/calibur-account-utilities",
              label: "Utility Methods"
            },
          ],
        },
        {
          type: "doc",
          id: "wallet/abstractionkit/external-signers",
          label: "External Signers"
        },
        {
          type: "doc",
          id: "wallet/abstractionkit/bundler",
          label: "Bundler"
        },
        {
          type: "doc",
          id: "wallet/abstractionkit/paymaster",
          label: "Paymaster"
        },
        {
          type: "doc",
          id: "wallet/abstractionkit/candide-paymaster",
          label: "CandidePaymaster"
        },
        {
          type: "doc",
          id: "wallet/abstractionkit/utilities",
          label: "Utilities"
        },
      ],
    },
    {
      type: "category",
      collapsed: true,
      label: "Technical Reference",
      items: [
        {
          type: "doc",
          id: "wallet/technical-reference/chain-nuances",
          label: "EVM Chain Nuances"
        },
        {
          type: "doc",
          id: "wallet/technical-reference/deployments",
          label: "Deployment Addresses"
        },
      ],
    },
  ],
  experimentalSideBar: [
    {
      type: "category",
      collapsible: false,
      className: "category-not-collapsible",
      label: "Labs",
      items: [
        {
          type: "doc",
          id: "account-abstraction/research/eil",
          label: "Ethereum Interoperability Layer"
        },
        {
          type: "doc",
          id: "account-abstraction/research/safe-policies",
          label: "Safe Policies"
        },
        {
          type: "doc",
          id: "account-abstraction/research/safe-simulation",
          label: "Safe Simulation"
        },
        {
          type: "doc",
          id: "account-abstraction/research/gasless-revocation",
          label: "Gasless EIP-7702 Revocation"
        },
      ],
    },
  ],
  gasSideBar: [
    {
      type: "category",
      collapsible: false,
      className: "category-not-collapsible",
      label: "Sponsor Gas",
      items: [
        {
          type: "doc",
          id: "wallet/guides/send-gasless-tx",
          label: "Sponsor Your Users' Gas"
        },
        {
          type: "doc",
          id: "instagas/overview",
          label: "Create a Gas Policy"
        },
        {
          type: "doc",
          id: "instagas/gas-policies",
          label: "Policy Rules"
        },
      ],
    },
    {
      type: "category",
      collapsible: false,
      className: "category-not-collapsible",
      label: "Pay Gas in Tokens",
      items: [
        {
          type: "doc",
          id: "wallet/guides/pay-gas-in-erc20",
          label: "EVM"
        },
        {
          type: "doc",
          id: "wallet/guides/pay-gas-in-usdt-solana",
          label: "Solana"
        },
        {
          type: "doc",
          id: "wallet/paymaster/tokens-supported",
          label: "Supported Gas Tokens"
        },
      ],
    },
    {
      type: "category",
      collapsible: false,
      className: "category-not-collapsible",
      label: "Manage Policies by API",
      items: [
        {
          type: "doc",
          id: "platform/overview",
          label: "Platform API Overview"
        },
        {
          type: "doc",
          id: "platform/gas-policy-api",
          label: "Gas Policy API"
        },
      ],
    },
    {
      type: "category",
      collapsible: false,
      className: "category-not-collapsible",
      label: "More",
      items: [
        {
          type: "doc",
          id: "instagas/usecases",
          label: "Public Gas Policies"
        },
        {
          type: "doc",
          id: "instagas/architecture",
          label: "How It Works"
        },
      ],
    },
  ],
};

module.exports = sidebars;
