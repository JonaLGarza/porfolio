import { lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import Seo from "../seo/Seo";

// The panels pull in @solana/web3.js; the heading paints before they arrive.
const Web3Lab = lazy(() => import("../components/organisms/Web3Lab/Web3Lab"));

export default function Web3LabPage() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-8 sm:px-8 md:pt-20">
      <Seo path="lab" />
      <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{t("web3lab.heading")}</h1>
      <p className="mt-4 mb-14 max-w-[62ch] text-lg text-muted-foreground">{t("web3lab.intro")}</p>
      <Suspense fallback={<div className="min-h-[100svh]" aria-busy="true" />}>
        <Web3Lab />
      </Suspense>
    </div>
  );
}
