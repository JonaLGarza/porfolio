import { Connection, clusterApiUrl, type PublicKey } from "@solana/web3.js";

/**
 * RPC endpoint. Override with VITE_SOLANA_RPC (e.g. a Helius/Triton URL) for
 * higher rate limits; defaults to the public mainnet-beta endpoint.
 */
export const SOLANA_RPC =
  (import.meta.env.VITE_SOLANA_RPC as string | undefined) ?? clusterApiUrl("mainnet-beta");

export const connection = new Connection(SOLANA_RPC, "confirmed");

/** Minimal typing for the provider Phantom injects at window.phantom.solana */
export interface PhantomProvider {
  isPhantom?: boolean;
  publicKey: PublicKey | null;
  isConnected: boolean;
  connect(opts?: { onlyIfTrusted?: boolean }): Promise<{ publicKey: PublicKey }>;
  disconnect(): Promise<void>;
  signMessage(message: Uint8Array, display?: "utf8" | "hex"): Promise<{ signature: Uint8Array }>;
  on(event: "connect" | "disconnect" | "accountChanged", handler: (arg?: PublicKey | null) => void): void;
  removeListener?(event: string, handler: (...args: unknown[]) => void): void;
  off?(event: string, handler: (...args: unknown[]) => void): void;
}

declare global {
  interface Window {
    phantom?: { solana?: PhantomProvider };
  }
}

export function getPhantomProvider(): PhantomProvider | undefined {
  if (typeof window === "undefined") return undefined;
  const provider = window.phantom?.solana;
  return provider?.isPhantom ? provider : undefined;
}

export const shortenAddress = (address: string, chars = 4) =>
  `${address.slice(0, chars)}…${address.slice(-chars)}`;

export const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
