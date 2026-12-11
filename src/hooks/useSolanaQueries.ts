import { useMutation, useQuery } from "@tanstack/react-query";
import { LAMPORTS_PER_SOL, type PublicKey } from "@solana/web3.js";
import { connection } from "../lib/solana";

export const solanaKeys = {
  all: ["solana"] as const,
  network: () => [...solanaKeys.all, "network"] as const,
  balance: (address: string) => [...solanaKeys.all, "balance", address] as const,
  signatures: (address: string) => [...solanaKeys.all, "signatures", address] as const,
};

export interface NetworkStats {
  slot: number;
  epoch: number;
  epochProgress: number;
  tps: number;
}

/** Live network stats, polled every 10s (paused while the tab is hidden). */
export function useNetworkStats() {
  return useQuery({
    queryKey: solanaKeys.network(),
    queryFn: async (): Promise<NetworkStats> => {
      const [epochInfo, samples] = await Promise.all([
        connection.getEpochInfo(),
        connection.getRecentPerformanceSamples(5),
      ]);
      const totalTx = samples.reduce((acc, s) => acc + s.numTransactions, 0);
      const totalSecs = samples.reduce((acc, s) => acc + s.samplePeriodSecs, 0);
      return {
        slot: epochInfo.absoluteSlot,
        epoch: epochInfo.epoch,
        epochProgress: epochInfo.slotIndex / epochInfo.slotsInEpoch,
        tps: totalSecs ? Math.round(totalTx / totalSecs) : 0,
      };
    },
    refetchInterval: 10_000,
    staleTime: 5_000,
  });
}

/** SOL balance for the connected wallet. */
export function useSolBalance(publicKey: PublicKey | null) {
  const address = publicKey?.toBase58() ?? "";
  return useQuery({
    queryKey: solanaKeys.balance(address),
    queryFn: async () => (await connection.getBalance(publicKey!)) / LAMPORTS_PER_SOL,
    enabled: !!publicKey,
    refetchInterval: 30_000,
  });
}

/** Most recent transaction signatures for the connected wallet. */
export function useRecentSignatures(publicKey: PublicKey | null, limit = 5) {
  const address = publicKey?.toBase58() ?? "";
  return useQuery({
    queryKey: solanaKeys.signatures(address),
    queryFn: () => connection.getSignaturesForAddress(publicKey!, { limit }),
    enabled: !!publicKey,
  });
}

/** Sign-in-style message signing, modelled as a mutation. */
export function useSignMessage(sign: (message: string) => Promise<Uint8Array>) {
  return useMutation({ mutationFn: sign });
}
