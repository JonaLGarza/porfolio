import { Connection, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import type { ChainAdapter, ChainInfo } from "./types";
import { SOLANA_RPC } from "../solana";
import { solanaSlot } from "./heights";

export const solanaInfo: ChainInfo = {
  id: "solana",
  name: "Solana",
  family: "solana",
  symbol: "SOL",
  heightLabel: "slot",
  rpcUrl: SOLANA_RPC,
  explorerAddress: (a) => `https://solscan.io/account/${a}`,
};

export function isValidSolanaAddress(address: string): boolean {
  try {
    return new PublicKey(address).toBase58() === address;
  } catch {
    return false;
  }
}

export function createSolanaAdapter(connection = new Connection(solanaInfo.rpcUrl, "confirmed")): ChainAdapter {
  return {
    info: solanaInfo,
    getLatestHeight: () => solanaSlot(solanaInfo.rpcUrl),
    getBalance: async (address) => (await connection.getBalance(new PublicKey(address))) / LAMPORTS_PER_SOL,
    isValidAddress: isValidSolanaAddress,
  };
}
