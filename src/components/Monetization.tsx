import { useState } from "react";
import { PRICE_ROWS } from "../data";
import { useCountUp } from "../hooks";
import { Reveal, SectionHead } from "./Chrome";
import { IconStamp } from "./Icons";

const fmt = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

function Stepper({
  label,
  value,
  onChange,
  max,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  max: number;
  hint: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label className="kick text-[0.6rem] text-ink/70">{label}</label>
        <div className="flex items-center gap-2">
          <button
            aria-label={`Decrease ${label}`}
            onClick={() => onChange(Math.max(0, value - 1))}
            className="chip-btn flex h-7 w-7 items-center justify-center rounded-sm border border-line bg-paper font-mono text-sm text-ink hover:border-ink"
          >
            −
          </button>
          <span className="w-9 text-center font-mono text-[0.85rem] font-semibold text-ink">{value}</span>
          <button
            aria-label={`Increase ${label}`}
            onClick={() => onChange(Math.min(max, value + 1))}
            className="chip-btn flex h-7 w-7 items-center justify-center rounded-sm border border-line bg-paper font-mono text-sm text-ink hover:border-ink"
          >
            +
          </button>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="mt-2 w-full accent-teal"
      />
      <p className="mt-1 text-[0.66rem] text-ink/45">{hint}</p>
    </div>
  );
}

export function Monetization() {
  const [subs, setSubs] = useState(3);
  const [ent, setEnt] = useState(1);
  const [apps, setApps] = useState(25);

  const lo = subs * 199 * 12 + ent * 8000 + apps * 100;
  const hi = subs * 499 * 12 + ent * 25000 + apps * 500;
  const animLo = useCountUp(lo);
  const animHi = useCountUp(hi);
  const midMrr = Math.round((lo + hi) / 2 / 12);
  const animMrr = useCountUp(midMrr);

  return (
    <section id="pricing" className="ledger-light scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHead
          page="04"
          kicker="Monetisation"
          title={
            <>
              Four ways <span className="text-teal">the register earns.</span>
            </>
          }
          lede="Indicative pricing for a lean startup — deliberately a range, because the first three customers set the real number. The estimator is a planning toy, not a forecast."
        />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* pricing ledger */}
          <div>
            <Reveal>
              <div className="overflow-hidden border-2 border-ink bg-card">
                {PRICE_ROWS.map((row, i) => (
                  <div
                    key={row.model}
                    className={`row-hover group grid gap-2 p-5 sm:grid-cols-[1fr_auto] sm:items-center ${
                      i > 0 ? "border-t border-line" : ""
                    } hover:bg-paper2/70`}
                  >
                    <div>
                      <p className="kick text-[0.6rem] text-teal">
                        {String(i + 1).padStart(2, "0")} · revenue line
                      </p>
                      <h3 className="disp mt-1 text-xl text-ink">{row.model}</h3>
                      <p className="mt-1 max-w-sm text-[0.78rem] leading-relaxed text-ink/60">{row.note}</p>
                    </div>
                    <div className="sm:text-right">
                      <p className="disp-black text-[1.7rem] leading-none text-ink transition-colors group-hover:text-teal">
                        {row.price}
                      </p>
                      <p className="kick mt-1 text-[0.55rem] text-ink/45">{row.cadence}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={110}>
              <p className="mt-5 flex items-start gap-3 border-l-[3px] border-amber bg-amberlight/50 px-4 py-3 text-[0.78rem] leading-relaxed text-ink/70">
                <IconStamp className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                <span>
                  <strong className="font-semibold text-amber">Planning estimates, not guarantees.</strong>{" "}
                  The bundle line exists to pull provenance through Estate Guardian's existing pipeline —
                  attach rate matters more than list price.
                </span>
              </p>
            </Reveal>
          </div>

          {/* estimator */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <Reveal>
              <div className="border-2 border-ink bg-card shadow-[8px_8px_0_0_rgba(14,124,134,0.25)]">
                <div className="flex items-center justify-between border-b-2 border-ink bg-teal px-5 py-3">
                  <p className="kick text-[0.6rem] text-ink">Year-one scenario estimator</p>
                  <span className="kick rounded-sm bg-ink px-2 py-0.5 text-[0.52rem] text-tealbright">
                    Toy model
                  </span>
                </div>
                <div className="space-y-6 p-5">
                  <Stepper
                    label="Team subscriptions"
                    value={subs}
                    onChange={setSubs}
                    max={20}
                    hint="£199–£499 / month each"
                  />
                  <Stepper
                    label="Enterprise agreements"
                    value={ent}
                    onChange={setEnt}
                    max={8}
                    hint="£8k–£25k / year each"
                  />
                  <Stepper
                    label="Certified applications"
                    value={apps}
                    onChange={setApps}
                    max={150}
                    hint="£100–£500 / app / year · MSP handovers"
                  />
                </div>
                <div className="border-t-2 border-ink bg-ink px-5 py-5 text-paper">
                  <p className="kick text-[0.58rem] text-fog">Indicative year-one ARR</p>
                  <p className="disp-black mt-2 text-[clamp(1.4rem,3vw,2rem)] leading-tight text-tealbright">
                    {fmt(animLo)} <span className="text-paper/50">–</span> {fmt(animHi)}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-linedark pt-3">
                    <span className="kick text-[0.55rem] text-fog">Mid-point MRR</span>
                    <span className="font-mono text-[0.85rem] font-semibold text-paper">{fmt(animMrr)}</span>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-4 text-center font-mono text-[0.62rem] text-ink/40">
                Range reflects the published price bands · excludes bundle attach · not a forecast
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
