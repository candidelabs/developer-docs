import { stateOverrideSetParameters } from "../requestRpcData";
import {
  userOperationReturnParamsV06,
  userOperationParamV07,
  stateOverrideSetType,
  GasOptionType,
  PolygonChainType,
} from "./userOperation";

export const signerType = [
  {
    key: "Signer",
    type: "ECDSAPublicAddress | WebauthnPublicKey",
    description:
      "Signer type which can be either an ECDSA public address or a Webauthn public key",
  },
];
export const ecdsaSignatureType = [
  {
    key: "ECDSASignature",
    type: "string",
    description: "ECDSA signature represented as a string",
  },
];
export const ecdsaPublicAddressType = [
  {
    key: "ECDSAPublicAddress",
    type: "string",
    description: "Public address of an ECDSA (EOA) owner",
  },
];
export const webauthnSignatureDataType = [
  {
    key: "authenticatorData",
    type: "ArrayBuffer",
    description:
      "Binary data returned by the authenticator during the Webauthn process",
  },
  {
    key: "clientDataFields",
    type: "string",
    description: "Fields associated with the client's Webauthn request data",
  },
  {
    key: "rs",
    type: "[bigint, bigint]",
    description:
      "Array of two bigints representing the 'r' and 's' values of the signature",
  },
];

export const initCodeOverrides = [
  {
    key: "threshold?",
    type: "number",
    description:
      "Signature threshold, defines how many signatures are required. Default is 1.",
  },
  {
    key: "c2Nonce?",
    type: "bigint",
    description:
      "Create2 nonce used to generate different sender addresses from the same owners. Default is 0.",
  },
  {
    key: "entrypointAddress?",
    type: "string",
    description: "Address of the entry point for transactions or contracts.",
  },
  {
    key: "safe4337ModuleAddress?",
    type: "string",
    description: "Address of the Safe 4337 module.",
  },
  {
    key: "safeModuleSetupAddress?",
    type: "string",
    description: "Address used for setting up the Safe module.",
  },
  {
    key: "safeAccountSingleton?",
    type: "SafeAccountSingleton",
    description:
      'Safe singleton address and init hash. Default is Safe L2 v1.4.1 ("0x29fcB43b46531BcA003ddC8FCB67FFE91900C762"), or Safe L2 v1.5.0 ("0xEdd160fEBBD92E350D4D398fb636302fccd67C7e") for SafeMultiChainSigAccountV2. Pass the exported Safe_L2_V1_4_1 or Safe_L2_V1_5_0 to pick one explicitly.',
  },
  {
    key: "safeAccountFactoryAddress?",
    type: "string",
    description:
      'Address of the Safe Factory. Default is "0x4e1DCf7AD4e460CfD30791CCC4F9c8a4f820ec67".',
  },
  {
    key: "multisendContractAddress?",
    type: "string",
    description:
      'Address of the Safe MultiSend contract. Default is "0x38869bf66a61cF6bDB996A6aE40D5853Fd43B526".',
  },
  {
    key: "webAuthnSharedSigner?",
    type: "string",
    description: "Shared signer used for WebAuthn-based authentication.",
  },
  {
    key: "eip7212WebAuthnPrecompileVerifierForSharedSigner?",
    type: "string",
    description:
      "Verifier contract for WebAuthn precompile, related to the shared signer.",
  },
  {
    key: "eip7212WebAuthnContractVerifierForSharedSigner?",
    type: "string",
    description:
      "Contract verifier for WebAuthn-based shared signer, compliant with EIP-7212.",
  },
  {
    key: "onChainIdentifierParams?",
    type: "OnChainIdentifierParamsType",
    description: "Parameters for on-chain identifier tracking.",
  },
  {
    key: "onChainIdentifier?",
    type: "string",
    description: "Pre-computed on-chain identifier string.",
  },
];

export const createInitCodeParamV2 = [
  {
    key: "owners[]",
    type: signerType,
    description:
      "Pass the owner(s) address(es) of the account. It can be a single owner account, a multi-sig, or a WebAuthn",
  },
  {
    key: "initCodeOverrides?",
    type: initCodeOverrides,
    description: "Override values to change the initialization default values",
  },
];

export const createInitCodeReturnV2 = [
  {
    key: "initCode",
    type: "string",
    description:
      "The initCode of the account, only needed if the account is not yet on-chain and needs to be created",
  },
];

export const createAccountAddressAndInitCodeParamV2 = [
  {
    key: "owners[]",
    type: signerType,
    description:
      "Pass the owner(s) address(es) of the account. It can be a single owner account, a multi-sig, or a WebAuthn",
  },
  {
    key: "initCodeOverrides?",
    type: initCodeOverrides,
    description: "Override values to change the initialization default values",
  },
];

export const createAccountAddressAndInitCodeReturnV2 = [
  {
    key: "account address",
    type: "string",
    description: "The Safe Account Address",
  },
  {
    key: "initcode",
    type: "string",
    description: "The initCode field in the userOperation",
  },
];

export const createFactoryAddressAndDataParamV3 = [
  {
    key: "owners[]",
    type: signerType,
    description:
      "Pass the owner(s) address(es) of the account. It can be a single owner account, a multi-sig, or a WebAuthn",
  },
  {
    key: "initCodeOverrides?",
    type: initCodeOverrides,
    description: "Override values to change the initialization default values",
  },
];

export const createFactoryAddressAndDataReturnV3 = [
  {
    key: "factory address",
    type: "string",
    description: "The Safe factory address",
  },
  {
    key: "factory data",
    type: "string",
    description: "The factory data",
  },
];

export const createInitializerCallDataParamV2 = [
  {
    key: "owners[]",
    type: signerType,
    description:
      "Pass the owner(s) address(es) of the account. It can be a single owner account, a multi-sig, or a WebAuthn",
  },
  {
    key: "threshold",
    type: "number",
    description:
      "Signature threshold: how many owner signatures are required",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description: "Address of the Safe 4337 module.",
      },
      {
        key: "safeModuleSetupAddress?",
        type: "string",
        description: "Address used for setting up the Safe module.",
      },
      {
        key: "multisendContractAddress?",
        type: "string",
        description:
          'Address of the Safe MultiSend contract. Default is "0x38869bf66a61cF6bDB996A6aE40D5853Fd43B526".',
      },
      {
        key: "webAuthnSharedSigner?",
        type: "string",
        description: "Shared signer used for WebAuthn-based authentication.",
      },
      {
        key: "eip7212WebAuthnPrecompileVerifierForSharedSigner?",
        type: "string",
        description:
          "Verifier contract for WebAuthn precompile, related to the shared signer.",
      },
      {
        key: "eip7212WebAuthnContractVerifierForSharedSigner?",
        type: "string",
        description:
          "Contract verifier for WebAuthn-based shared signer, compliant with EIP-7212.",
      },
    ],
    description: "Override values to change the initialization default values",
  },
];

export const createInitializerCallDataParamV3 =
  createInitializerCallDataParamV2;

export const createInitializerCallDataReturnV2 = [
  {
    key: "calldata",
    type: "string",
    description: "The initializer calldata",
  },
];

export const createInitializerCallDataReturnV3 =
  createInitializerCallDataReturnV2;

export const smartAccountParameters = [
  {
    key: "accountAddress",
    type: "string",
    description: "The address of the smart account.",
  },
  {
    key: "proxyByteCode",
    type: "string",
    description: "The bytecode of the proxy.",
  },
  {
    key: "initializerFunctionSelector",
    type: "string",
    description: "The selector for the initializer function.",
  },
  {
    key: "initializerFunctionInputAbi",
    type: "string[]",
    description: "The ABI for the initializer function input.",
  },
  {
    key: "executorFunctionSelector",
    type: "string",
    description: "The selector for the executor function.",
  },
  {
    key: "executorFunctionInputAbi",
    type: "string[]",
    description: "The ABI for the executor function input.",
  },
];

export const createAccountAddressParam = [
  {
    key: "owners[]",
    type: signerType,
    description:
      "Pass the owner(s) address(es) of the account. It can be a single owner account, a multi-sig, or a WebAuthn",
  },
  {
    key: "initCodeOverrides",
    type: initCodeOverrides,
    description: "Override values to change the initialization default values",
  },
];

export const createAccountAddressReturn = [
  {
    key: "Smart Account Address",
    type: "string",
    description: "Smart Account Address",
  },
];

export const createNewAccountReturn = [
  {
    key: "[sender,initCode]",
    type: "[string,BytesLike]",
    description:
      "Returns an array that includes the sender (account address) and the factory generator function callData for the initCode",
  },
];

export const initializeNewAccountParam = [
  {
    key: "owners[]",
    type: signerType,
    description:
      "Pass the owner(s) address(es) of the account. It can be a single owner account, a multi-sig, or a WebAuthn",
  },
  {
    key: "initCodeOverrides?",
    type: initCodeOverrides,
    description: "Override values to change the initialization default values",
  },
];

export const initializeNewAccountReturnV2 = [
  {
    key: "SafeAccount class",
    type: "SafeAccountV0_2_0",
    description:
      "An instance of the Safe V2 Account and the initialization parameters",
  },
];

export const initializeNewAccountReturnV3 = [
  {
    key: "SafeAccount class",
    type: "SafeAccountV0_3_0",
    description:
      "An instance of the Safe V3 Account and the initialization parameters",
  },
];

export const initializeNewAccountReturnMultiChainSig = [
  {
    key: "SafeAccount class",
    type: "SafeMultiChainSigAccountV1 | SafeMultiChainSigAccountV2",
    description:
      "An instance of the class it was called on (V1 or V2), with the initialization parameters",
  },
];

export const getUserOperationEip712HashParamV2 = [
  {
    key: "userOperation",
    type: userOperationReturnParamsV06,
    description: "UserOperation to hash",
  },
  {
    key: "chainId",
    type: "bigint",
    description: "target chain id",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "validAfter?",
        type: "bigint",
        description: "Timestamp the signature will be valid after",
      },
      {
        key: "validUntil?",
        type: "bigint",
        description: "Timestamp the signature will be valid until",
      },
      {
        key: "entrypointAddress?",
        type: "string",
        description: "Target entrypoint. Defaults to EP v0.6",
      },
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description: "Defaults to official 4337 safe module address",
      },
    ],
    description: "Overrides for the default values",
  },
];

export const getUserOperationEip712HashReturnV2 = [
  {
    key: "userOperation",
    type: "string",
    description: "userOperation hash",
  },
];

export const getUserOperationEip712HashParamV3 = [
  {
    key: "userOperation",
    type: userOperationParamV07,
    description: "UserOperation to hash",
  },
  {
    key: "chainId",
    type: "bigint",
    description: "target chain id",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "validAfter?",
        type: "bigint",
        description: "Timestamp the signature will be valid after",
      },
      {
        key: "validUntil?",
        type: "bigint",
        description: "Timestamp the signature will be valid until",
      },
      {
        key: "entrypointAddress?",
        type: "string",
        description: "Target entrypoint. Defaults to EP v0.7",
      },
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description: "Defaults to official 4337 safe module address",
      },
    ],
    description: "Overrides for the default values",
  },
];

export const getUserOperationEip712HashReturnV3 = [
  {
    key: "userOperation",
    type: "string",
    description: "userOperation hash",
  },
];

export const metaTransactionType = [
  {
    key: "MetaTransaction",
    type: [
      {
        key: "to",
        type: "string",
        description:
          "To address, or the the target contract address for the transaction",
      },
      {
        key: "value",
        type: "bigint",
        description:
          "Value transfered if making a native token transfer. (usually 0n for contract interaction with non-native tokens like erc-20 tokens)",
      },
      {
        key: "data",
        type: "string",
        description: "The call data for the transaction",
      },
      {
        key: "operation?",
        type: "Operation: enum",
        description:
          "Default to 0 for a Call. 1 for a Delegate Call. (Optional)",
      },
    ],
    description:
      "MetaTransaction is the type of transaction to construct a Safe operation.",
  },
];

export const createAccountCallDataSingleTransactionReturn = [
  {
    key: "callData",
    type: "string",
    description:
      "CallData to be includes in the user operation to send a single transaction",
  },
];

export const createAccountCallDataBatchTransactionsReturn = [
  {
    key: "callData",
    type: "string",
    description:
      "CallData to be includes in the user operation to send a single transaction",
  },
];

export const createCallDataSingleTransactionWithPaymasterReturn = [
  {
    key: "callData",
    type: "BytesLike",
    description:
      "Calldata to be included in the user operation to send a single transaction with a Token Paymaster",
  },
];

export const createCallDataBatchTransactionWithPaymasterReturn = [
  {
    key: "callData",
    type: "BytesLike",
    description:
      "Calldata to be included in the user operation to send a batch of transactions with the Token Paymaster",
  },
];

export const createEthCallDataParam = [
  {
    key: "To Address",
    type: "string",
    description: "Receiving address",
  },
  {
    key: "Value",
    type: "BigNumberish",
    description: "Amount value. In Wei",
  },
];

export const createEthCallDataReturn = [
  {
    key: "CallData",
    type: "BytesLike",
    description:
      "Call Data to execute a transfer of ETH or any native token (Matic)",
  },
];

export const createCallDataParam = [
  {
    key: "To Address",
    type: "string",
    description: "To address (Smart contract or account)",
  },
  {
    key: "Value",
    type: "BigNumberish",
    description: "Value of ETH being transfered in this transaction",
  },
  {
    key: "Data",
    type: "BytesLike",
    description: "Data",
  },
  {
    key: "Operation",
    type: "Operation: enum",
    description: "0 for a Call, and 1 for a Delegate Call",
  },
  {
    key: "Paymaster Address",
    type: "string",
    description: "The paymaster address if using one",
  },
  {
    key: "ERC-20 Token Address",
    type: "string",
    description: "Token address of the ERC-20 if using a token paymaster",
  },
  {
    key: "Approve Amount",
    type: "BigNumberish",
    description:
      "approveAmount for the token paymaster - To pay for gas using erc-20 token",
  },
];

export const createCallDataReturn = [
  {
    key: "callData",
    type: "string",
    description: "Call Data",
  },
];

export const signerSignaturePair = [
  {
    key: "signer",
    type: "ECDSAPublicAddress | WebauthnPublicKey",
    description:
      "Signer type which can be either an ECDSA public address or a Webauthn public key",
  },
  {
    key: "signature",
    type: "string",
    description: "signature",
  },
  {
    key: "isContractSignature?",
    type: "boolean",
    description: "Whether this is a contract signature (EIP-1271)",
  },
];

export const signerTypePairType = [
  {
    key: "SignerSignaturePair[]",
    type: signerSignaturePair,
    description: "Signature Pair",
  },
];

export const createBaseUserOperationOverrides = [
  {
    key: "nonce",
    type: "bigint",
    description: "Anti-replay parameter (see “Semi-abstracted Nonce Support” )",
  },
  {
    key: "callData",
    type: "string",
    description:
      "The data to pass to the sender during the main execution call",
  },
  {
    key: "callGasLimit",
    type: "bigint",
    description: "The amount of gas to allocate the main execution call",
  },
  {
    key: "verificationGasLimit",
    type: "bigint",
    description: "The amount of gas to allocate for the verification step",
  },
  {
    key: "preVerificationGas",
    type: "bigint",
    description:
      "The amount of gas to pay for to compensate the bundler for pre-verification execution and calldata",
  },
  {
    key: "maxFeePerGas",
    type: "bigint",
    description: "Maximum fee per gas (similar to EIP-1559 max_fee_per_gas)",
  },
  {
    key: "maxPriorityFeePerGas",
    type: "bigint",
    description:
      "Maximum priority fee per gas (similar to EIP-1559 max_priority_fee_per_gas)",
  },
  {
    key: "callGasLimitPercentageMultiplier",
    type: "number",
    description:
      "Set the callGasLimitPercentageMultiplier instead of estimating gas using the bundler",
  },
  {
    key: "verificationGasLimitPercentageMultiplier",
    type: "number",
    description:
      "Set the verificationGasLimitPercentageMultiplier instead of estimating gas using the bundler",
  },
  {
    key: "preVerificationGasPercentageMultiplier",
    type: "number",
    description:
      "Set the preVerificationGasPercentageMultiplier instead of estimating gas using the bundler",
  },
  {
    key: "maxFeePerGasPercentageMultiplier",
    type: "number",
    description:
      "Set the maxFeePerGasPercentageMultiplier instead of querying the current gas price from the RPC node",
  },
  {
    key: "maxPriorityFeePerGasPercentageMultiplier",
    type: "number",
    description:
      "Set the maxPriorityFeePerGasPercentageMultiplier instead of querying the current gas price from the RPC node",
  },
  {
    key: "state_override_set?",
    type: stateOverrideSetType,
    description: "Pass state overrides for gas estimation",
  },
  {
    key: "dummySignerSignaturePairs[]",
    type: signerTypePairType,
    description: "Provide dummy signatures for the operation",
  },
  {
    key: "expectedSigners[]",
    type: signerType,
    description:
      "A array of expected signers that will sign over the transaction. This improves the gas estimates.",
  },
  {
    key: "webAuthnSharedSigner",
    type: "string",
    description: "Specify the WebAuthn shared signer",
  },
  {
    key: "webAuthnSignerFactory",
    type: "string",
    description: "Specify the WebAuthn signer factory",
  },
  {
    key: "webAuthnSignerSingleton",
    type: "string",
    description: "Specify the WebAuthn signer singleton",
  },
  {
    key: "webAuthnSignerProxyCreationCode",
    type: "string",
    description: "Specify the WebAuthn signer proxy creation code",
  },
  {
    key: "eip7212WebAuthnPrecompileVerifier",
    type: "string",
    description: "Specify the EIP-7212 WebAuthn precompile verifier",
  },
  {
    key: "eip7212WebAuthnContractVerifier",
    type: "string",
    description: "Specify the EIP-7212 WebAuthn contract verifier",
  },
  {
    key: "safeModuleExecutorFunctionSelector",
    type: "SafeModuleExecutorFunctionSelector",
    description: "Specify the function selector for the safe module executor",
  },
  {
    key: "multisendContractAddress",
    type: "string",
    description: "Specify the multisend contract address",
  },
  {
    key: "gasLevel",
    type: GasOptionType,
    description: "Multiplier to determine the gas price for the user operation",
  },
  {
    key: "polygonGasStation",
    type: PolygonChainType,
    description: "To specify the polygon network",
  },
  {
    key: "isMultiChainSignature?",
    type: "boolean",
    description: "Whether this is a multi-chain signature using Merkle proofs",
  },
  {
    key: "parallelPaymasterInitValues?",
    type: "ParallelPaymasterInitValues",
    description: "Paymaster fields for parallel signing (EntryPoint v0.9)",
  },
  {
    key: "skipGasEstimation?",
    type: "boolean",
    description:
      "When true, skip the bundler's eth_estimateUserOperationGas call. Gas limits fall back to any overrides or 0n. The returned UserOperation is always populated with a dummy signature so it stays valid for downstream paymaster sponsorship calls that require a placeholder signature.",
  },
];

export const createUserOperationV6Overrides =
  createBaseUserOperationOverrides.concat({
    key: "initCode",
    type: "string",
    description:
      "The initCode of the account, only needed if the account is not yet on-chain and needs to be created",
  });

export const createUserOperationV7Overrides =
  createBaseUserOperationOverrides.concat(
    {
      key: "factory",
      type: "string",
      description:
        "Set the factory address instead of using the calculated value",
    },
    {
      key: "factoryData",
      type: "string",
      description: "Set the factory data instead of using the calculated value",
    }
  );

export const signUserOperationParamV06 = [
  {
    key: "userOperation",
    type: "UserOperationV6",
    description: "userOperation to sign",
  },
  {
    key: "privateKeys",
    type: "string[]",
    description: "private keys of owners/signers",
  },
  {
    key: "chainId",
    type: "bigint",
    description: "target chain id",
  },
  {
    key: "options?",
    type: [
      {
        key: "validAfter?",
        type: "bigint",
        description: "Timestamp the signature will be valid after",
      },
      {
        key: "validUntil?",
        type: "bigint",
        description: "Timestamp the signature will be valid until",
      },
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description:
          "Override the Safe 4337 module address used when constructing the signature. Defaults to the module of the account instance.",
      },
    ],
    description: "SafeSignatureOptions: per-call signing options",
  },
];

export const signUserOperationParamV07 = [
  {
    key: "userOperation",
    type: "UserOperationV7",
    description: "userOperation to sign",
  },
  {
    key: "privateKeys",
    type: "string[]",
    description: "private keys of owners/signers",
  },
  {
    key: "chainId",
    type: "bigint",
    description: "target chain id",
  },
  {
    key: "options?",
    type: [
      {
        key: "validAfter?",
        type: "bigint",
        description: "Timestamp the signature will be valid after",
      },
      {
        key: "validUntil?",
        type: "bigint",
        description: "Timestamp the signature will be valid until",
      },
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description:
          "Override the Safe 4337 module address used when constructing the signature. Defaults to the module of the account instance.",
      },
    ],
    description: "SafeSignatureOptions: per-call signing options",
  },
];

export const signUserOperationReturn = [
  {
    key: "Signature field",
    type: "string",
    description:
      "UserOperation Signature with the data passed into the account along with the nonce during the verification step",
  },
];

export const sendUserOperationParamV7 = [
  {
    key: "userOperation",
    type: "UserOperationV7",
    description: "userOperation to send",
  },
  {
    key: "bundlerRpc",
    type: "string | Transport | Bundler",
    description: "bundler rpc to send userOperation",
  },
];

export const sendUserOperationParamV06 = [
  {
    key: "userOperation",
    type: "UserOperationV6",
    description: "userOperation to send",
  },
  {
    key: "bundlerRpc",
    type: "string | Transport | Bundler",
    description: "bundler rpc to send userOperation",
  },
];

export const sendUserOperationReturn = [
  {
    key: "userOperationHash",
    type: "string",
    description:
      "The hash over the userOp (except signature), entryPoint and chainId",
  },
  {
    key: "bundler",
    type: "Bundler",
    description: "The Bundler class",
  },
  {
    key: "entrypointAddress",
    type: "string",
    description: "The entrypoint address where the useroperation got executed",
  },
  {
    key: "included()",
    type: "Promise<UserOperationReceiptResult>",
    description:
      "Waits for the user operation to be included onchain and returns the user operation receipt. Takes optional timeoutInSeconds (default 180) and requestIntervalInSeconds (default 2), and throws an AbstractionKitError with code TIMEOUT if the receipt is not found in time. A poll that fails with a transient error is retried, and the last failure becomes the cause of the TIMEOUT error",
  },
];

export const estimateUserOperationGasParamV6 = [
  {
    key: "userOperation",
    type: "UserOperationV6",
    description: "userOperation to send",
  },
  {
    key: "bundlerRpc",
    type: "string | Transport | Bundler",
    description: "bundler rpc to send userOperation",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "stateOverrideSet?",
        type: stateOverrideSetType,
        description: "Pass state overrides for gas estimation",
      },
      {
        key: "dummySignerSignaturePairs?",
        type: signerTypePairType,
        description: "Provide dummy signatures for the operation",
      },
      {
        key: "expectedSigners?",
        type: signerType,
        description:
          "The expected signers that will sign over the transaction. This improves the gas estimates.",
      },
      {
        key: "webAuthnSharedSigner?",
        type: "string",
        description: "Specify the WebAuthn shared signer",
      },
      {
        key: "webAuthnSignerFactory?",
        type: "string",
        description: "Specify the WebAuthn signer factory",
      },
      {
        key: "webAuthnSignerSingleton?",
        type: "string",
        description: "Specify the WebAuthn signer singleton",
      },
      {
        key: "webAuthnSignerProxyCreationCode?",
        type: "string",
        description: "Specify the WebAuthn signer proxy creation code",
      },
      {
        key: "eip7212WebAuthnPrecompileVerifier?",
        type: "string",
        description: "Specify the EIP-7212 WebAuthn precompile verifier",
      },
      {
        key: "eip7212WebAuthnContractVerifier?",
        type: "string",
        description: "Specify the EIP-7212 WebAuthn contract verifier",
      },
    ],
    description: "overrides for the default values",
  },
];

export const estimateUserOperationGasParamV7 = [
  {
    key: "userOperation",
    type: "UserOperationV7",
    description: "userOperation to send",
  },
  {
    key: "bundlerRpc",
    type: "string | Transport | Bundler",
    description: "bundler rpc to send userOperation",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "stateOverrideSet?",
        type: stateOverrideSetType,
        description: "Pass state overrides for gas estimation",
      },
      {
        key: "dummySignerSignaturePairs?",
        type: signerTypePairType,
        description: "Provide dummy signatures for the operation",
      },
      {
        key: "expectedSigners?",
        type: signerType,
        description:
          "The expected signers that will sign over the transaction. This improves the gas estimates.",
      },
      {
        key: "webAuthnSharedSigner?",
        type: "string",
        description: "Specify the WebAuthn shared signer",
      },
      {
        key: "webAuthnSignerFactory?",
        type: "string",
        description: "Specify the WebAuthn signer factory",
      },
      {
        key: "webAuthnSignerSingleton?",
        type: "string",
        description: "Specify the WebAuthn signer singleton",
      },
      {
        key: "webAuthnSignerProxyCreationCode?",
        type: "string",
        description: "Specify the WebAuthn signer proxy creation code",
      },
      {
        key: "eip7212WebAuthnPrecompileVerifier?",
        type: "string",
        description: "Specify the EIP-7212 WebAuthn precompile verifier",
      },
      {
        key: "eip7212WebAuthnContractVerifier?",
        type: "string",
        description: "Specify the EIP-7212 WebAuthn contract verifier",
      },
    ],
    description: "overrides for the default values",
  },
];

export const safeModuleExecutorFunctionSelectorType = [
  {
    key: "executeUserOpWithErrorString",
    type: "0x541d63c8",
    description: "Executor that bubbles up the revert reason of the inner call (default)",
  },
  {
    key: "executeUserOp",
    type: "0x7bb37428",
    description: "Executor that reverts without returning the inner revert reason",
  },
];

export const createAccountCallDataSingleTransactionParam = [
  {
    key: "metaTransaction",
    type: metaTransactionType,
    description: "The MetaTransaction to create calldata for",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "safeModuleExecutorFunctionSelector?",
        type: safeModuleExecutorFunctionSelectorType,
        description:
          "Safe has two executor functions executeUserOpWithErrorString and executeUserOp. Defaults to executeUserOpWithErrorString",
      },
    ],
    description: "Overrides for the default values",
  },
];

export const createAccountCallDataBatchTransactionsParam = [
  {
    key: "metaTransactions[]",
    type: metaTransactionType,
    description: "The MetaTransactions to create calldata for",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "safeModuleExecutorFunctionSelector?",
        type: safeModuleExecutorFunctionSelectorType,
        description:
          "Safe has two executor functions executeUserOpWithErrorString and executeUserOp. Defaults to executeUserOpWithErrorString",
      },
      {
        key: "multisendContractAddress?",
        type: "string",
        description:
          'Address of the Safe MultiSend contract. Default is "0x38869bf66a61cF6bDB996A6aE40D5853Fd43B526".',
      },
    ],
    description: "Overrides for the default values",
  },
];

export const formatEip712SignaturesToUseroperationSignatureParam = [
  {
    key: "signersAddresses",
    type: "string[]",
    description: "Public addresses of the signers, in the same order as signatures",
  },
  {
    key: "signatures",
    type: "string[]",
    description: "EIP-712 signatures, one per signer address",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "validAfter?",
        type: "bigint",
        description: "Timestamp the signature will be valid after",
      },
      {
        key: "validUntil?",
        type: "bigint",
        description: "Timestamp the signature will be valid until",
      },
      {
        key: "isMultiChainSignature?",
        type: "boolean",
        description: "Whether this is a multi-chain signature using Merkle proofs",
      },
      {
        key: "merkleProof?",
        type: "string",
        description: "Merkle proof for multi-chain signature verification",
      },
    ],
    description: "overrides for the default values",
  },
];

export const formatEip712SignaturesToUseroperationSignatureReturn = [
  {
    key: "signature",
    type: "string",
    description: "The EIP-712 Signature",
  },
];

export const isDeployedParams = [
  {
    key: "accountAddress",
    type: "string",
    description: "The Safe account address to check.",
  },
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description: "The JSON-RPC API URL for the target chain.",
  },
];

export const isDeployedReturn = [
  {
    key: "isDeployed",
    type: "Promise<boolean>",
    description:
      "Resolves to true if non-empty bytecode is deployed at accountAddress, false otherwise.",
  },
];

export const isModuleEnabledParams = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description: "The JSON-RPC API url for the target chain.",
  },
  {
    key: "moduleAddress",
    type: "string",
    description: "The module address to check if enabled.",
  },
];

export const isModuleEnabledReturn = [
  {
    key: "isEnabled",
    type: "Promise<boolean>",
    description: "Indicates whether the specified module is enabled.",
  },
];

export const createSwapOwnerMetaTransactionsParams = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description:
      "The JSON-RPC API URL for the target chain to fetch the previous owner.",
  },
  {
    key: "newOwner",
    type: signerType,
    description: "The public address of the new owner to be added.",
  },
  {
    key: "oldOwner",
    type: "Signer",
    description: "The public address of the owner to be replaced.",
  },
  {
    key: "overrides",
    description: "Overrides for the default values used in the transaction.",
    type: [
      {
        key: "prevOwner",
        type: "string",
        description:
          "If set, it will be used as the previous owner instead of fetching it.",
      },
      {
        key: "eip7212WebAuthnPrecompileVerifier",
        type: "string",
        description: "Address for the EIP-7212 WebAuthn precompile verifier.",
      },
      {
        key: "eip7212WebAuthnContractVerifier",
        type: "string",
        description: "Address for the EIP-7212 WebAuthn contract verifier.",
      },
      {
        key: "webAuthnSignerFactory",
        type: "string",
        description: "Address for the WebAuthn signer factory.",
      },
      {
        key: "webAuthnSignerSingleton",
        type: "string",
        description: "Address for the WebAuthn signer singleton.",
      },
      {
        key: "webAuthnSignerProxyCreationCode",
        type: "string",
        description: "Creation code of the WebAuthn signer proxy.",
      },
    ],
  },
];

export const createSwapOwnerMetaTransactionsReturn = [
  {
    key: "MetaTransaction[]",
    type: [
      {
        key: "to",
        type: "string",
        description:
          "The target address for each meta-transaction (Safe account address).",
      },
      {
        key: "data",
        type: "string",
        description:
          "The encoded function call data for the swap owner transaction.",
      },
      {
        key: "value",
        type: "bigint",
        description:
          "The value to be sent with the meta-transaction, set to zero for these functions.",
      },
    ],
    description:
      "A promise that resolves to a list of meta-transactions for swapping the specified owner and deploying the verifier if necessary.",
  },
];

export const createRemoveOwnerMetaTransactionParams = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description:
      "The JSON-RPC API URL for the target chain to fetch the previous owner.",
  },
  {
    key: "ownerToDelete",
    type: signerType,
    description: "The public address of the owner to be deleted.",
  },
  {
    key: "threshold",
    type: "number",
    description:
      "The new threshold value for owner confirmations after removal.",
  },
  {
    key: "overrides",
    description:
      "Optional Overrides for the default values used in the transaction.",
    type: [
      {
        key: "prevOwner",
        type: "string",
        description:
          "If set, it will be used as the previous owner instead of fetching it.",
      },
      {
        key: "eip7212WebAuthnPrecompileVerifier",
        type: "string",
        description: "Address for the EIP-7212 WebAuthn precompile verifier.",
      },
      {
        key: "eip7212WebAuthnContractVerifier",
        type: "string",
        description: "Address for the EIP-7212 WebAuthn contract verifier.",
      },
      {
        key: "webAuthnSignerFactory",
        type: "string",
        description: "Address for the WebAuthn signer factory.",
      },
      {
        key: "webAuthnSignerSingleton",
        type: "string",
        description: "Address for the WebAuthn signer singleton.",
      },
      {
        key: "webAuthnSignerProxyCreationCode",
        type: "string",
        description: "Creation code of the WebAuthn signer proxy.",
      },
    ],
  },
];

export const createRemoveOwnerMetaTransactionReturn = [
  {
    key: "MetaTransaction",
    type: [
      {
        key: "to",
        type: "string",
        description:
          "The target address for the meta-transaction (Safe account address).",
      },
      {
        key: "data",
        type: "string",
        description: "The encoded function call data for removing the owner.",
      },
      {
        key: "value",
        type: "bigint",
        description:
          "The value to be sent with the meta-transaction, set to zero for this function.",
      },
    ],
    description:
      "A promise that resolves to the meta-transaction object for removing the specified owner.",
  },
];

export const createDisableModuleMetaTransactionParams = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description:
      "The JSON-RPC API URL for the target chain to fetch the previous module address.",
  },
  {
    key: "moduleToDisableAddress",
    type: "string",
    description: "The address of the module to be disabled.",
  },
  {
    key: "accountAddress",
    type: "string",
    description: "The Safe account address for which to disable the module.",
  },
  {
    key: "overrides",
    description:
      "Optional overrides for the default values used in the transaction.",
    type: [
      {
        key: "prevModuleAddress",
        type: "string",
        description:
          "If set, it will be used as the previous module address instead of fetching it.",
      },
      {
        key: "modulesStart",
        type: "string",
        description: "Starting address for the module pagination query.",
      },
      {
        key: "modulesPageSize",
        type: "bigint",
        description: "Page size for the module pagination query.",
      },
    ],
  },
];

export const createDisableModuleMetaTransactionReturn = [
  {
    key: "MetaTransaction",
    type: [
      {
        key: "to",
        type: "string",
        description:
          "The target address for the meta-transaction (Safe account address).",
      },
      {
        key: "data",
        type: "string",
        description: "The encoded function call data for disabling the module.",
      },
      {
        key: "value",
        type: "bigint",
        description:
          "The value to be sent with the meta-transaction, set to zero for this function.",
      },
    ],
    description:
      "A promise that resolves to the meta-transaction object for disabling the specified module.",
  },
];

export const createAddOwnerWithThresholdMetaTransactionsParams = [
  {
    key: "newOwner",
    type: signerType,
    description: "The public address of the new owner to be added",
  },
  {
    key: "threshold",
    type: "number",
    description: "The new threshold value for owner confirmations.",
  },
  {
    key: "overrides",
    description:
      "Optional Overrides for the default values used in the transaction.",
    type: [
      {
        key: "nodeRpcUrl",
        type: "(string | Transport | JsonRpcNode)?",
        description:
          "The JSON-RPC API url for the target chain, to check if the new webauthn owner is deployed or not",
      },
      {
        key: "eip7212WebAuthnPrecompileVerifier",
        type: "string?",
        description: "Address for the EIP-7212 WebAuthn precompile verifier.",
      },
      {
        key: "eip7212WebAuthnContractVerifier",
        type: "string?",
        description: "Address for the EIP-7212 WebAuthn contract verifier.",
      },
      {
        key: "webAuthnSignerFactory",
        type: "string?",
        description: "Address for the WebAuthn signer factory.",
      },
      {
        key: "webAuthnSignerSingleton",
        type: "string?",
        description: "Address for the WebAuthn signer singleton.",
      },
      {
        key: "webAuthnSignerProxyCreationCode",
        type: "string?",
        description: "Creation code of the WebAuthn signer proxy.",
      },
    ],
  },
];

export const createAddOwnerWithThresholdMetaTransactionsReturn = [
  {
    key: "Promise<MetaTransaction[]>",
    type: [
      {
        key: "to",
        type: "string",
        description:
          "The target address for the meta-transaction (Safe account address).",
      },
      {
        key: "data",
        type: "string",
        description: "The encoded function call data for adding an owner.",
      },
      {
        key: "value",
        type: "bigint",
        description:
          "The value to be sent with the meta-transaction, set to zero for this function.",
      },
    ],
    description:
      "The meta-transaction object for adding a new owner with the specified threshold.",
  },
];

export const webAuthnPublicKeyType = [
  {
    key: "x",
    type: "bigint",
    description: "The x coordinate of the webAuthn public key",
  },
  {
    key: "y",
    type: "bigint",
    description: "The y coordinate of the webAuthn public key",
  },
];

export const verifyWebAuthnSignatureForMessageHashParam = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description: "The JSON-RPC API url for the target chain.",
  },
  {
    key: "signer",
    type: webAuthnPublicKeyType,
    description: "The x and y coordinates of the webAuthn public key",
  },
  {
    key: "messageHash",
    type: "string",
    description: "The 0x-prefixed 32-byte hash of the message to verify",
  },
  {
    key: "signature",
    type: "string",
    description: "The signed message",
  },
  {
    key: "overrides",
    type: [
      {
        key: "webAuthnSignerSingleton",
        type: "string",
        description: "Specify the WebAuthn signer singleton",
      },
      {
        key: "eip7212WebAuthnPrecompileVerifier",
        type: "string",
        description: "Specify the EIP-7212 WebAuthn precompile verifier",
      },
      {
        key: "eip7212WebAuthnContractVerifier",
        type: "string",
        description: "Specify the EIP-7212 WebAuthn contract verifier",
      },
    ],
    description: "Optional overrides for webAuthn verify signature message",
  },
];

export const verifyWebAuthnSignatureForMessageHashReturn = [
  {
    key: "isValid",
    type: "Promise<boolean>",
    description: "Returns true if the message is valid signature",
  },
];

export const getUserOperationEip712DataV7Param = [
  {
    key: "userOperation",
    type: userOperationParamV07,
    description: "UserOp to hash",
  },
  {
    key: "chainId",
    type: "bigint",
    description: "target chain id",
  },
  {
    key: "overrides?",
    description: "optional overrides",
    type: [
      {
        key: "validAfter?",
        type: "bigint",
        description: "Timestamp the signature will be valid after",
      },
      {
        key: "validUntil?",
        type: "bigint",
        description: "Timestamp the signature will be valid until",
      },
      {
        key: "entrypointAddress?",
        type: "string",
        description: "Address of the entrypoint contract",
      },
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description: "Address of the Safe 4337 module.",
      },
    ],
  },
];

export const getUserOperationEip712DataV6Param = [
  {
    key: "userOperation",
    type: userOperationReturnParamsV06,
    description: "UserOp to hash",
  },
  {
    key: "chainId",
    type: "bigint",
    description: "target chain id",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "validAfter?",
        type: "bigint",
        description: "Timestamp the signature will be valid after",
      },
      {
        key: "validUntil?",
        type: "bigint",
        description: "Timestamp the signature will be valid until",
      },
      {
        key: "entrypointAddress?",
        type: "string",
        description: "Address of the entrypoint contract",
      },
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description: "Address of the Safe 4337 module.",
      },
    ],
  },
];

export const safeUserOperationTypedDataDomainType = [
  {
    key: "chainId",
    type: "number",
    description: "target chain id",
  },
  {
    key: "verifyingContract",
    type: "string",
    description: "safe 4337 module contract on traget entrypoint",
  },
];

export const safeUserOperationTypedMessageValueType = [
  {
    key: "safe",
    type: "string",
    description: "the userop sender address of the safe account",
  },
  ...userOperationReturnParamsV06.filter(
    (item) => item.key !== "sender" && item.key !== "signature"
  ),
  {
    key: "validAfter",
    type: "bigint",
    description: "Timestamp the signature will be valid after",
  },
  {
    key: "validUntil",
    type: "bigint",
    description: "Timestamp the signature will be valid until",
  },
  {
    key: "entryPoint",
    type: "string",
    description: "EntryPoint contract address",
  },
];

export const getUserOperationEip712DataReturn = [
  {
    key: "domain",
    type: safeUserOperationTypedDataDomainType,
    description: "Safe userOperation typed data domain",
  },
  {
    key: "types",
    type: "Record<string, {name: string;type: string;}[]>",
    description: "The Safe Typed structured data to be signed",
  },
  {
    key: "messageValue",
    type: safeUserOperationTypedMessageValueType,
    description: "Safe userOperation typed message value",
  },
];

export const constructorV2Param = [
  {
    key: "accountAddress",
    type: "string",
    description: "The on-chain address of the deployed Safe account.",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description: "Override the default Safe 4337 module address.",
      },
      {
        key: "entrypointAddress?",
        type: "string",
        description: "Override the default EntryPoint address.",
      },
      {
        key: "onChainIdentifierParams?",
        type: "OnChainIdentifierParamsType",
        description: "Parameters for on-chain identifier tracking.",
      },
      {
        key: "onChainIdentifier?",
        type: "string",
        description: "Pre-computed on-chain identifier string.",
      },
    ],
    description: "Optional overrides for module and EntryPoint addresses.",
  },
];

export const constructorV2Return = [
  {
    key: "SafeAccountV0_2_0",
    type: "SafeAccountV0_2_0",
    description: "An instance of the SafeAccountV0_2_0 class connected to the existing account.",
  },
];

export const createMigrateToV3Param = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description: "The JSON-RPC API URL for the target chain.",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "safeV06ModuleAddress?",
        type: "string",
        description: "Override the Safe v0.6 module address to disable.",
      },
      {
        key: "safeV07ModuleAddress?",
        type: "string",
        description: "Override the Safe v0.7 module address to enable.",
      },
      {
        key: "prevModuleAddress?",
        type: "string",
        description:
          "Override the linked-list predecessor of the module being disabled. Defaults to an on-chain lookup.",
      },
      {
        key: "pageSize?",
        type: "bigint",
        description: "Page size for the module pagination query.",
      },
      {
        key: "modulesStart?",
        type: "string",
        description: "Starting address for the module pagination query.",
      },
      {
        key: "skipPreflight?",
        type: "boolean",
        description:
          "Skip the on-chain check that verifies the account is a Safe (>= 1.4.1) running the old module before building the batch. Defaults to false.",
      },
    ],
    description: "Optional overrides for contract addresses, pagination, and the preflight check.",
  },
];

export const createMigrateToV3Return = [
  {
    key: "MetaTransaction[]",
    type: [
      {
        key: "to",
        type: "string",
        description: "The target address for the meta-transaction.",
      },
      {
        key: "data",
        type: "string",
        description: "The encoded function call data.",
      },
      {
        key: "value",
        type: "bigint",
        description: "The value to send with the meta-transaction (0n for these operations).",
      },
    ],
    description:
      "Array of meta-transactions that disable the v0.6 module, enable the v0.7 module, and update the fallback handler.",
  },
];

// Safe Unified Account (SafeMultiChainSigAccountV1 / SafeMultiChainSigAccountV2) types

export const userOperationToSignType = [
  {
    key: "chainId",
    type: "bigint",
    description: "Target chain ID for this UserOperation",
  },
  {
    key: "userOperation",
    type: "UserOperationV9",
    description: "The UserOperation to sign",
  },
  {
    key: "validAfter?",
    type: "bigint",
    description: "Timestamp the signature will be valid after",
  },
  {
    key: "validUntil?",
    type: "bigint",
    description: "Timestamp the signature will be valid until",
  },
  {
    key: "options?",
    type: "{ validAfter?: bigint; validUntil?: bigint }",
    description:
      "Validity window. Each field set here takes precedence over the top-level one",
  },
];

// UserOperationToSignWithOverrides: only accepted by formatSignaturesToUseroperationsSignatures
export const userOperationToSignWithOverridesType = [
  ...userOperationToSignType.filter((item) => item.key !== "options?"),
  {
    key: "options?",
    type: "SafeSignatureOptions",
    description:
      "Per-operation signing options such as the Safe 4337 module address. In v0.3.5 this replaced the generic overrides field for non-WebAuthn options.",
  },
  {
    key: "webAuthnSignatureOverrides?",
    type: "WebAuthnSignatureOverrides",
    description:
      "Per-operation WebAuthn signature encoding overrides, such as isInit or WebAuthn verifier addresses. In v0.3.5 this replaced the WebAuthn-specific values previously carried in overrides.",
  },
];

export const signUserOperationsParam = [
  {
    key: "userOperationsToSign",
    type: "UserOperationToSign[]",
    description: "Array of UserOperations with their target chain IDs and optional validity windows",
  },
  {
    key: "privateKeys",
    type: "string[]",
    description: "Private keys of the Safe owners to sign with",
  },
];

export const signUserOperationsReturn = [
  {
    key: "signatures",
    type: "string[]",
    description:
      "Array of signatures, one per UserOperation. Each contains the Merkle proof for its respective chain. If only one UserOperation is provided, falls back to single-chain signing.",
  },
];

export const getMultiChainEip712HashParam = [
  {
    key: "userOperationsToSign",
    type: "UserOperationToSign[]",
    description: "Array of UserOperations with their target chain IDs",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description: "Override the Safe 4337 module address. Defaults to the Safe 4337 multi-chain signature module.",
      },
      {
        key: "entrypointAddress?",
        type: "string",
        description: "Override the EntryPoint address. Defaults to EntryPoint v0.9.",
      },
    ],
    description: "Optional overrides for module and entrypoint addresses",
  },
];

export const getMultiChainEip712HashReturn = [
  {
    key: "hash",
    type: "string",
    description: "The EIP-712 hash of the Merkle tree root, ready for signing by wallets",
  },
];

export const getMultiChainEip712DataParam = [
  {
    key: "userOperationsToSign",
    type: "UserOperationToSign[]",
    description: "Array of UserOperations with their target chain IDs",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "safe4337ModuleAddress?",
        type: "string",
        description: "Override the Safe 4337 module address. Defaults to the Safe 4337 multi-chain signature module.",
      },
      {
        key: "entrypointAddress?",
        type: "string",
        description: "Override the EntryPoint address. Defaults to EntryPoint v0.9.",
      },
    ],
    description: "Optional overrides for module and entrypoint addresses",
  },
];

export const getMultiChainEip712DataReturn = [
  {
    key: "domain",
    type: "{ verifyingContract: string }",
    description: "The EIP-712 domain with the Safe 4337 module as verifying contract",
  },
  {
    key: "types",
    type: "Record<string, { name: string; type: string }[]>",
    description: "The EIP-712 type definitions for multi-chain operations",
  },
  {
    key: "messageValue",
    type: "{ merkleTreeRoot: string }",
    description: "The message containing the Merkle tree root of all UserOperation hashes",
  },
];

export const formatSignaturesToUseroperationsSignaturesParam = [
  {
    key: "userOperationsToSign",
    type: "UserOperationToSignWithOverrides[]",
    description:
      "Array of UserOperations with their target chain IDs and optional per-operation options / WebAuthn signature overrides",
  },
  {
    key: "signerSignaturePairs",
    type: "SignerSignaturePair[]",
    description: "Array of signer address and signature pairs from EIP-712 signing",
  },
];

export const formatSignaturesToUseroperationsSignaturesReturn = [
  {
    key: "signatures",
    type: "string[]",
    description: "Array of formatted signatures with Merkle proofs, one per UserOperation",
  },
];

// v0.7 -> v0.9 module migration (SafeAccountV0_3_0)

export const createMigrateToMultiChainSigParam = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description: "The JSON-RPC API URL for the target chain.",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "safeV07ModuleAddress?",
        type: "string",
        description: "Override the EntryPoint v0.7 module address to disable.",
      },
      {
        key: "safeV09ModuleAddress?",
        type: "string",
        description: "Override the EntryPoint v0.9 module address to enable.",
      },
      {
        key: "prevModuleAddress?",
        type: "string",
        description:
          "Override the linked-list predecessor of the module being disabled. Defaults to an on-chain lookup.",
      },
      {
        key: "modulesStart?",
        type: "string",
        description: "Starting address for the module pagination query.",
      },
      {
        key: "modulesPageSize?",
        type: "bigint",
        description: "Page size for the module pagination query.",
      },
      {
        key: "skipPreflight?",
        type: "boolean",
        description:
          "Skip the on-chain check that verifies the account is a Safe (>= 1.4.1) running the old module before building the batch. Defaults to false.",
      },
    ],
    description: "Optional overrides for contract addresses, pagination, and the preflight check.",
  },
];

export const createMigrateToMultiChainSigReturn = [
  {
    key: "MetaTransaction[]",
    type: [
      {
        key: "to",
        type: "string",
        description: "The target address for the meta-transaction.",
      },
      {
        key: "data",
        type: "string",
        description: "The encoded function call data.",
      },
      {
        key: "value",
        type: "bigint",
        description: "The value to send with the meta-transaction (0n for these operations).",
      },
    ],
    description:
      "Array of meta-transactions that disable the v0.7 module, enable the v0.9 Safe4337MultiChainSignatureModule, and update the fallback handler.",
  },
];

export const getFallbackHandlerParams = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description: "The JSON-RPC API URL for the target chain.",
  },
];

export const getFallbackHandlerReturn = [
  {
    key: "fallbackHandler",
    type: "Promise<string>",
    description: "Resolves to the address of the active ERC-4337 fallback handler (module) set on the Safe.",
  },
];

export const getSafeVersionParams = [
  {
    key: "nodeRpcUrl",
    type: "string | Transport | JsonRpcNode",
    description: "The JSON-RPC API URL for the target chain.",
  },
];

export const getSafeVersionReturn = [
  {
    key: "version",
    type: "Promise<string>",
    description: 'Resolves to the Safe singleton version string read from VERSION(), e.g. "1.4.1".',
  },
];

// estimateUserOperationGas (SafeMultiChainSigAccountV1)

export const estimateUserOperationGasParamMultiChainSig = [
  {
    key: "userOperation",
    type: "UserOperationV9",
    description: "The UserOperation to estimate gas for.",
  },
  {
    key: "bundlerRpc",
    type: "string | Transport | Bundler",
    description: "The bundler RPC URL used to run eth_estimateUserOperationGas.",
  },
  {
    key: "overrides?",
    type: [
      {
        key: "stateOverrideSet?",
        type: "StateOverrideSet",
        description: "State overrides passed to the bundler during estimation.",
      },
      {
        key: "dummySignerSignaturePairs?",
        type: "SignerSignaturePair[]",
        description: "Dummy signer/signature pairs used as placeholders during estimation.",
      },
      {
        key: "expectedSigners?",
        type: "Signer[]",
        description:
          "The signers whose signatures will be produced at sign time. Used to build dummy signatures when dummySignerSignaturePairs is not provided.",
      },
      {
        key: "webAuthnSharedSigner?",
        type: "string",
        description: "Specify the WebAuthn shared signer. Defaults to the Safe Passkey module v0.2.1 value.",
      },
      {
        key: "webAuthnSignerFactory?",
        type: "string",
        description: "Specify the WebAuthn signer factory. Defaults to the Safe Passkey module v0.2.1 value.",
      },
      {
        key: "webAuthnSignerSingleton?",
        type: "string",
        description: "Specify the WebAuthn signer singleton. Defaults to the Safe Passkey module v0.2.1 value.",
      },
      {
        key: "webAuthnSignerProxyCreationCode?",
        type: "string",
        description: "Specify the WebAuthn signer proxy creation code. Defaults to the Safe Passkey module v0.2.1 value.",
      },
      {
        key: "eip7212WebAuthnPrecompileVerifier?",
        type: "string",
        description: "Specify the WebAuthn precompile verifier. Defaults to the RIP-7951 precompile.",
      },
      {
        key: "eip7212WebAuthnContractVerifier?",
        type: "string",
        description: "Specify the WebAuthn contract verifier. Defaults to the Daimo P256 verifier.",
      },
    ],
    description: "Optional overrides for the estimation, such as bundler state overrides and the dummy signatures used while estimating.",
  },
];

export const estimateUserOperationGasReturnMultiChainSig = [
  {
    key: "[preVerificationGas, verificationGasLimit, callGasLimit]",
    type: "Promise<[bigint, bigint, bigint]>",
    description:
      "Resolves to a tuple of the estimated preVerificationGas, verificationGasLimit, and callGasLimit.",
  },
];
