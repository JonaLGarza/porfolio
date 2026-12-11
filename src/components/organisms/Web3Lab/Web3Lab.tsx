import { m } from "framer-motion";
import { Activity, ExternalLink, Layers, LogOut, PenLine, Timer, Wallet } from "lucide-react";
import { useTranslation } from "react-i18next";
import Button from "../../atoms/Button";
import { usePhantom } from "../../../hooks/usePhantom";
import {
  useNetworkStats,
  useRecentSignatures,
  useSignMessage,
  useSolBalance,
} from "../../../hooks/useSolanaQueries";
import { shortenAddress, toHex } from "../../../lib/solana";
import { card } from "./card";
import { lazy, Suspense } from "react";

// ethers.js only loads with the multi-chain section.
const MultiChainPanel = lazy(() => import("./MultiChainPanel"));
import DevnetTransferPanel from "./DevnetTransferPanel";
import MarketsPanel from "./MarketsPanel";
const nf = new Intl.NumberFormat();

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-primary">{icon}</span>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="font-mono font-semibold tabular-nums">{value}</div>
      </div>
    </div>
  );
}

function NetworkPanel() {
  const { t } = useTranslation();
  const { data, isPending, isError, isFetching, dataUpdatedAt } = useNetworkStats();

  return (
    <div className={card}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">{t("web3lab.network.title")}</h3>
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <span
            className={`h-2 w-2 rounded-full ${isError ? "bg-red-500" : isFetching ? "bg-amber-400 animate-pulse" : "bg-emerald-500"}`}
          />
          {isError
            ? t("web3lab.network.error")
            : dataUpdatedAt
              ? new Date(dataUpdatedAt).toLocaleTimeString()
              : t("web3lab.loading")}
        </span>
      </div>
      {isPending && !isError ? (
        <p className="text-sm text-muted-foreground">{t("web3lab.loading")}</p>
      ) : data ? (
        <div className="grid grid-cols-2 gap-4">
          <Stat icon={<Layers className="size-4" />} label={t("web3lab.network.slot")} value={nf.format(data.slot)} />
          <Stat icon={<Activity className="size-4" />} label="TPS" value={nf.format(data.tps)} />
          <Stat icon={<Timer className="size-4" />} label={t("web3lab.network.epoch")} value={String(data.epoch)} />
          <Stat
            icon={<Timer className="size-4" />}
            label={t("web3lab.network.progress")}
            value={`${(data.epochProgress * 100).toFixed(1)}%`}
          />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{t("web3lab.network.error_hint")}</p>
      )}
    </div>
  );
}

function WalletPanel({ phantom }: { phantom: ReturnType<typeof usePhantom> }) {
  const { t } = useTranslation();
  const { publicKey, status, error, connect, disconnect, signMessage } = phantom;
  const balance = useSolBalance(publicKey);
  const signatures = useRecentSignatures(publicKey);
  const sign = useSignMessage(signMessage);

  if (status === "unavailable") {
    return (
      <div className={card}>
        <h3 className="font-semibold mb-2">{t("web3lab.wallet.title")}</h3>
        <p className="text-sm text-muted-foreground mb-4">{t("web3lab.wallet.not_installed")}</p>
        <Button variant="secondary" asChild>
          <a href="https://phantom.com/download" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="size-4" /> {t("web3lab.wallet.install")}
          </a>
        </Button>
      </div>
    );
  }

  if (!publicKey) {
    return (
      <div className={card}>
        <h3 className="font-semibold mb-2">{t("web3lab.wallet.title")}</h3>
        <p className="text-sm text-muted-foreground mb-4">{t("web3lab.wallet.connect_hint")}</p>
        <Button onClick={connect} disabled={status === "connecting"}>
          <Wallet className="size-4" />
          {status === "connecting" ? t("web3lab.wallet.connecting") : t("web3lab.wallet.connect")}
        </Button>
        {error && <p className="text-xs text-red-500 mt-3">{error}</p>}
      </div>
    );
  }

  const address = publicKey.toBase58();

  return (
    <div className={card}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">{t("web3lab.wallet.title")}</h3>
        <Button variant="ghost" size="sm" onClick={disconnect}>
          <LogOut className="size-4" /> {t("web3lab.wallet.disconnect")}
        </Button>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">{t("web3lab.wallet.address")}</span>
          <a
            className="font-mono underline"
            href={`https://solscan.io/account/${address}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {shortenAddress(address)}
          </a>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">{t("web3lab.wallet.balance")}</span>
          <span className="font-mono tabular-nums">
            {balance.isPending ? "…" : balance.isError ? "—" : `${balance.data?.toFixed(4)} SOL`}
          </span>
        </div>

        <div>
          <div className="text-muted-foreground mb-1">{t("web3lab.wallet.recent_tx")}</div>
          {signatures.isPending ? (
            <p className="text-xs text-muted-foreground">{t("web3lab.loading")}</p>
          ) : signatures.data?.length ? (
            <ul className="space-y-1">
              {signatures.data.map((s) => (
                <li key={s.signature} className="flex justify-between text-xs font-mono">
                  <a
                    className="underline"
                    href={`https://solscan.io/tx/${s.signature}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {shortenAddress(s.signature, 6)}
                  </a>
                  <span className={s.err ? "text-red-500" : "text-emerald-500"}>
                    {s.err ? "failed" : "ok"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-muted-foreground">{t("web3lab.wallet.no_tx")}</p>
          )}
        </div>

        <div className="pt-2 border-t border-muted">
          <Button
            variant="secondary"
            size="sm"
            disabled={sign.isPending}
            onClick={() => sign.mutate(`${t("web3lab.wallet.sign_message")}\n${new Date().toISOString()}`)}
          >
            <PenLine className="size-4" /> {t("web3lab.wallet.sign")}
          </Button>
          {sign.isSuccess && (
            <p className="mt-2 text-xs font-mono break-all text-muted-foreground">
              {t("web3lab.wallet.signature")}: {toHex(sign.data).slice(0, 48)}…
            </p>
          )}
          {sign.isError && <p className="mt-2 text-xs text-red-500">{sign.error.message}</p>}
        </div>
      </div>
    </div>
  );
}

function Section({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <section className="mt-12 first:mt-0" aria-label={title}>
      <h3 className="text-xl font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-5">{intro}</p>
      {children}
    </section>
  );
}

export default function Web3Lab() {
  const { t } = useTranslation();
  const phantom = usePhantom();
  return (
    <section className="py-10 px-4 max-w-4xl mx-auto">
      <m.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h2 className="text-3xl font-bold mb-2">{t("web3lab.heading")}</h2>
        <p className="text-muted-foreground mb-8">{t("web3lab.intro")}</p>
      </m.div>
      <Section title={t("web3lab.sections.solana")} intro={t("web3lab.sections.solana_intro")}>
        <div className="grid gap-6 md:grid-cols-2">
          <NetworkPanel />
          <WalletPanel phantom={phantom} />
        </div>
      </Section>
      <Section title={t("web3lab.sections.markets")} intro={t("web3lab.sections.markets_intro")}>
        <MarketsPanel />
      </Section>
      <Section title={t("web3lab.sections.multichain")} intro={t("web3lab.sections.multichain_intro")}>
        <Suspense fallback={<p className="text-sm text-muted-foreground">{t("web3lab.loading")}</p>}>
          <MultiChainPanel />
        </Suspense>
      </Section>
      <Section title={t("web3lab.sections.devnet")} intro={t("web3lab.sections.devnet_intro")}>
        <div className="max-w-xl">
          <DevnetTransferPanel phantom={phantom} />
        </div>
      </Section>
      <p className="text-xs text-muted-foreground mt-10">
        {t("web3lab.stack")}{" "}
        <a
          className="underline"
          href="https://github.com/JonaLGarza/porfolio/tree/main/src/components/organisms/Web3Lab"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("web3lab.view_source")}
        </a>
      </p>
    </section>
  );
}
