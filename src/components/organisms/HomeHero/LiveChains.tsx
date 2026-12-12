import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocale } from "../../../hooks/useLocale";
import { useLiveHeights } from "../../../hooks/useLiveHeights";

const nf = new Intl.NumberFormat("en-US");

/** A height that briefly highlights when a new block arrives. */
function Height({ value }: { value?: number }) {
  const prev = useRef(value);
  const [tick, setTick] = useState(false);
  useEffect(() => {
    if (value !== undefined && prev.current !== undefined && value !== prev.current) {
      setTick(true);
      const id = setTimeout(() => setTick(false), 900);
      prev.current = value;
      return () => clearTimeout(id);
    }
    prev.current = value;
  }, [value]);
  return (
    <span
      className={`font-mono text-[0.9375rem] tabular-nums transition-colors duration-700 ${tick ? "text-signal" : "text-foreground"}`}
    >
      {value === undefined ? "—" : nf.format(value)}
    </span>
  );
}

export default function LiveChains() {
  const { t } = useTranslation();
  const { lp } = useLocale();
  const { rows, live } = useLiveHeights();

  return (
    <section
      aria-labelledby="live-title"
      className="rounded-xl border border-border bg-card p-5 shadow-[0_1px_0_0_var(--border),0_12px_32px_-16px_color-mix(in_oklab,var(--foreground)_25%,transparent)] sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="live-title" className="text-base font-semibold leading-snug">
          {t("live.title")}
        </h2>
        <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground" aria-live="polite">
          <span className={`size-2 rounded-full ${live ? "bg-signal" : "bg-muted-foreground"}`} aria-hidden />
          {t("live.count", { live, total: rows.length })}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{t("live.caption")}</p>

      <table className="mt-4 w-full text-[0.9375rem]">
        <caption className="sr-only">{t("live.table")}</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">{t("live.network")}</th>
            <th scope="col">{t("live.height")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-border first:border-t-0">
              <th scope="row" className="py-2 text-left font-normal">
                {r.name}
                <span className="ml-2 text-sm text-muted-foreground">{t(`live.${r.unit}`)}</span>
              </th>
              <td className="py-2 text-right">
                {r.isError && r.height === undefined ? (
                  <span className="text-sm text-muted-foreground">{t("live.unavailable")}</span>
                ) : (
                  <Height value={r.height} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Link to={lp("/porfolio/lab")} className="mt-4 inline-flex font-medium text-primary underline-offset-4 hover:underline">
        {t("live.link")}
      </Link>
    </section>
  );
}
