import { KPIS } from "../data";
import { useInView } from "../hooks";
import { Reveal, SectionHead } from "./Chrome";

function Spark({ data, active }: { data: number[]; active: boolean }) {
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 118 + 1;
    const y = 34 - (v / max) * 30;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return (
    <svg viewBox="0 0 120 36" className="h-10 w-full" aria-hidden>
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 260,
          strokeDashoffset: active ? 0 : 260,
          transition: "stroke-dashoffset 1.3s cubic-bezier(0.4, 0, 0.2, 1) 0.25s",
        }}
      />
      {active &&
        data.map((v, i) =>
          i === data.length - 1 ? (
            <circle
              key={i}
              cx={(i / (data.length - 1)) * 118 + 1}
              cy={34 - (v / max) * 30}
              r="3"
              fill="currentColor"
            />
          ) : null
        )}
    </svg>
  );
}

export function Kpis() {
  const [gridRef, gridIn] = useInView<HTMLDivElement>(0.15);

  return (
    <section id="kpis" className="ledger-dark scroll-mt-16 py-20 text-paper lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHead
          dark
          page="05"
          kicker="Success KPIs"
          title={
            <>
              The numbers that <span className="text-tealbright">keep us honest.</span>
            </>
          }
          lede="Eight measures, reviewed weekly. Values shown are indicative planning targets for the first two quarters — the deltas are the actual management signal."
        />

        <div ref={gridRef} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {KPIS.map((kpi, i) => (
            <Reveal key={kpi.label} delay={(i % 4) * 70} className={kpi.span === "col-span-2" ? "col-span-2" : "col-span-1"}>
              <div className="group row-hover flex h-full flex-col border border-linedark bg-ink2/80 p-5 hover:border-tealbright/60 hover:bg-ink3">
                <div className="flex items-start justify-between gap-3">
                  <p className="kick text-[0.55rem] text-fog">{kpi.label}</p>
                  <span
                    className={`kick shrink-0 rounded-sm px-1.5 py-0.5 text-[0.5rem] ${
                      kpi.up ? "bg-mosslight text-moss" : "bg-amberlight text-amber"
                    }`}
                  >
                    {kpi.delta}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <p className="disp-black text-[clamp(1.8rem,3.4vw,2.6rem)] leading-none text-paper transition-colors group-hover:text-tealbright">
                    {kpi.value}
                  </p>
                  <p className="kick text-[0.55rem] text-fog">{kpi.unit}</p>
                </div>
                <div className="mt-auto pt-4 text-tealbright">
                  <Spark data={kpi.spark} active={gridIn} />
                </div>
                <p className="mt-3 border-t border-linedark/70 pt-3 text-[0.7rem] leading-relaxed text-fog">
                  {kpi.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mt-6 text-center font-mono text-[0.62rem] text-fog">
            Indicative planning targets · false-positive rate and delivery hours are the two we optimise first —
            they set the trust and the margin.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
