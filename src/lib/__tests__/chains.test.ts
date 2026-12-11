// @vitest-environment node
import { describe, expect, it } from "vitest";
import { adapters, getAdapter, getEvmChainByNumericId, toHexChainId } from "../chains";

const SOL_ADDR = "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU";
const EVM_ADDR = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";

describe("chain registry", () => {
  it("registers Solana plus three EVM chains behind one interface", () => {
    expect(adapters.map((a) => a.info.id)).toEqual(["solana", "ethereum", "base", "polygon"]);
    for (const a of adapters) {
      expect(typeof a.getLatestHeight).toBe("function");
      expect(typeof a.getBalance).toBe("function");
    }
  });

  it("validates addresses per chain family", () => {
    expect(getAdapter("solana").isValidAddress(SOL_ADDR)).toBe(true);
    expect(getAdapter("solana").isValidAddress(EVM_ADDR)).toBe(false);
    expect(getAdapter("base").isValidAddress(EVM_ADDR)).toBe(true);
    expect(getAdapter("base").isValidAddress(SOL_ADDR)).toBe(false);
    expect(getAdapter("ethereum").isValidAddress("0x123")).toBe(false);
  });

  it("maps EIP-155 ids both ways", () => {
    expect(toHexChainId(8453)).toBe("0x2105");
    expect(getEvmChainByNumericId(137)?.id).toBe("polygon");
    expect(getEvmChainByNumericId(999999)).toBeUndefined();
  });

  it("throws for unknown chains", () => {
    // @ts-expect-error testing a runtime guard
    expect(() => getAdapter("dogecoin")).toThrow(/Unsupported chain/);
  });
});
