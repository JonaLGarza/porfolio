import { Connection, clusterApiUrl, type PublicKey, type Transaction } from "@solana/web3.js";

/**
 * RPC endpoint. Override with VITE_SOLANA_RPC (e.g. a Helius/Triton URL) for
 * higher rate limits; defaults to the public mainnet-beta endpoint.
 */
export const SOLANA_RPC =
  (import.meta.env.VITE_SOLANA_RPC as string | undefined) ?? "https://solana-rpc.publicnode.com";

export const connection = new Connection(SOLANA_RPC, "confirmed");

/** Devnet is the only cluster this site ever sends transactions to. */
export const DEVNET_RPC =
  (import.meta.env.VITE_SOLANA_DEVNET_RPC as string | undefined) ?? clusterApiUrl("devnet");
export const devnetConnection = new Connection(DEVNET_RPC, "confirmed");

/** Minimal typing for the provider Phantom injects at window.phantom.solana */
export interface PhantomProvider {
  isPhantom?: boolean;
  publicKey: PublicKey | null;
  isConnected: boolean;
  connect(opts?: { onlyIfTrusted?: boolean }): Promise<{ publicKey: PublicKey }>;
  disconnect(): Promise<void>;
  signTransaction<T extends Transaction>(transaction: T): Promise<T>;
  signMessage(message: Uint8Array, display?: "utf8" | "hex"): Promise<{ signature: Uint8Array }>;
  on(event: "connect" | "disconnect" | "accountChanged", handler: (arg?: PublicKey | null) => void): void;
  removeListener?(event: string, handler: (...args: unknown[]) => void): void;
  off?(event: string, handler: (...args: unknown[]) => void): void;
}

/** EIP-1193 provider Phantom injects at window.phantom.ethereum */
export interface Eip1193Provider {
  isPhantom?: boolean;
  request(args: { method: string; params?: unknown[] }): Promise<unknown>;
  on(event: string, handler: (...args: never[]) => void): void;
  removeListener(event: string, handler: (...args: never[]) => void): void;
}

export interface BtcAccount {
  address: string;
  addressType: "p2tr" | "p2wpkh" | "p2sh" | "p2pkh";
  publicKey: string;
  purpose: "payment" | "ordinals";
}

/** Provider Phantom injects at window.phantom.bitcoin */
export interface PhantomBitcoinProvider {
  isPhantom?: boolean;
  requestAccounts(): Promise<BtcAccount[]>;
  signMessage(address: string, message: Uint8Array): Promise<{ signature: Uint8Array; signedMessage: Uint8Array }>;
  on(event: "accountsChanged", handler: (accounts: BtcAccount[]) => void): void;
  removeListener(event: "accountsChanged", handler: (accounts: BtcAccount[]) => void): void;
}

declare global {
  interface Window {
    phantom?: { solana?: PhantomProvider; ethereum?: Eip1193Provider; bitcoin?: PhantomBitcoinProvider };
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

export function getPhantomEvmProvider(): Eip1193Provider | undefined {
  if (typeof window === "undefined") return undefined;
  const provider = window.phantom?.ethereum;
  return provider?.isPhantom ? provider : undefined;
}

export function getPhantomBitcoinProvider(): PhantomBitcoinProvider | undefined {
  if (typeof window === "undefined") return undefined;
  const provider = window.phantom?.bitcoin;
  return provider?.isPhantom ? provider : undefined;
}
