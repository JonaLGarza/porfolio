import { useQueries } from "@tanstack/react-query";
import { ENDPOINTS, type EndpointChain } from "../lib/chains/endpoints";
import { bitcoinTipHeight, evmBlockNumber, solanaSlot } from "../lib/chains/heights";

export const LIVE_CHAINS: { id: EndpointChain; name: string; unit: "slot" | "block" }[] = [
  { id: "solana", name: "Solana", unit: "slot" },
  { id: "bitcoin", name: "Bitcoin", unit: "block" },
  { id: "ethereum", name: "Ethereum", unit: "block" },
  { id: "base", name: "Base", unit: "block" },
  { id: "polygon", name: "Polygon", unit: "block" },
  { id: "bnb", name: "BNB Chain", unit: "block" },
  { id: "hyperevm", name: "HyperEVM", unit: "block" },
];

const read = (id: EndpointChain) =>
  id === "solana" ? solanaSlot(ENDPOINTS.solana) : id === "bitcoin" ? bitcoinTipHeight(ENDPOINTS.bitcoin) : evmBlockNumber(ENDPOINTS[id]);

/** Latest height per chain; Bitcoin polls slower because its blocks are ~10 minutes apart. */
export function useLiveHeights() {
  return useQueries({
    queries: LIVE_CHAINS.map((c) => ({
      queryKey: ["chain", c.id, "height"],
      queryFn: () => read(c.id),
      refetchInterval: c.id === "bitcoin" ? 60_000 : 10_000,
      staleTime: 5_000,
    })),
    combine: (results) => ({
      rows: results.map((r, i) => ({ ...LIVE_CHAINS[i], height: r.data, isError: r.isError })),
      updatedAt: Math.max(0, ...results.map((r) => r.dataUpdatedAt)),
      live: results.filter((r) => r.isSuccess).length,
    }),
  });
}
