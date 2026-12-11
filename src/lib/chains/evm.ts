import { JsonRpcProvider, formatEther, isAddress } from "ethers";
import type { ChainAdapter, ChainInfo } from "./types";

const env = import.meta.env as Record<string, string | undefined>;

export const evmChains: ChainInfo[] = [
  {
    id: "ethereum",
    name: "Ethereum",
    family: "evm",
    symbol: "ETH",
    heightLabel: "block",
    evmChainId: 1,
    rpcUrl: env.VITE_ETHEREUM_RPC ?? "https://ethereum-rpc.publicnode.com",
    explorerAddress: (a) => `https://etherscan.io/address/${a}`,
  },
  {
    id: "base",
    name: "Base",
    family: "evm",
    symbol: "ETH",
    heightLabel: "block",
    evmChainId: 8453,
    rpcUrl: env.VITE_BASE_RPC ?? "https://base-rpc.publicnode.com",
    explorerAddress: (a) => `https://basescan.org/address/${a}`,
  },
  {
    id: "polygon",
    name: "Polygon",
    family: "evm",
    symbol: "POL",
    heightLabel: "block",
    evmChainId: 137,
    rpcUrl: env.VITE_POLYGON_RPC ?? "https://polygon-bor-rpc.publicnode.com",
    explorerAddress: (a) => `https://polygonscan.com/address/${a}`,
  },
  {
    id: "bnb",
    name: "BNB Chain",
    family: "evm",
    symbol: "BNB",
    heightLabel: "block",
    evmChainId: 56,
    rpcUrl: env.VITE_BNB_RPC ?? "https://bsc-rpc.publicnode.com",
    explorerAddress: (a) => `https://bscscan.com/address/${a}`,
  },
  {
    id: "hyperevm",
    name: "HyperEVM",
    family: "evm",
    symbol: "HYPE",
    heightLabel: "block",
    evmChainId: 999,
    rpcUrl: env.VITE_HYPEREVM_RPC ?? "https://hyperliquid-rpc.publicnode.com",
    explorerAddress: (a) => `https://hyperevmscan.io/address/${a}`,
  },
];

export function createEvmAdapter(info: ChainInfo): ChainAdapter {
  if (info.family !== "evm" || !info.evmChainId) throw new Error(`${info.name} is not an EVM chain`);
  let provider: JsonRpcProvider | undefined;
  // staticNetwork skips the eth_chainId round-trip on every call.
  const rpc = () => (provider ??= new JsonRpcProvider(info.rpcUrl, info.evmChainId, { staticNetwork: true }));

  return {
    info,
    getLatestHeight: () => rpc().getBlockNumber(),
    getBalance: async (address) => Number(formatEther(await rpc().getBalance(address))),
    isValidAddress: (address) => isAddress(address),
  };
}

export const toHexChainId = (id: number) => `0x${id.toString(16)}`;
