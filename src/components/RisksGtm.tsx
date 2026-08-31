import { DEFENSIBILITY, RISKS } from "../data";
import { Reveal, SectionHead } from "./Chrome";
import { IconArrow, IconShield } from "./Icons";

export function RisksGtm() {
  return (
    <section id="risks" className="ledger-light scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHead
          page="05"
          kicker="Defensibility & risk"
          title={
            <>
              Moats you can audit, <span className="text-teal">risks you can read.</span>
            </>
          }
          lede="Defensibility comes from accumulated, explainable assurance assets — not from obscurity. Every key risk ships with its control in the same row, because a planning document that hides its risks is marketing."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          {/* defensibility */}
          <div>
            <p className="kick mb-4 flex items-center gap-2 text-teal">
              <IconShield className="h-4 w-4" />
              Defensibility / IP
            </p>
            <ul className="space-y-3">
              {DEFENSIBILITY.map((d, i) => (
                <Reveal as="li" key={d.title} delay={i * 80}>
                  <div className="group row-hover flex gap-4 border border-line bg-card p-5 hover:-translate-y-0.5 hover:border-ink">
                    <span className="disp-black text-xl text-paper2 transition-colors group-hover:text-tealbright">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="disp text-[1rem] text-ink">{d.title}</h3>
                      <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink/60">{d.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* risks → controls */}
          <div>
            <p className="kick mb-4 text-rust">Key risks → controls</p>
            <ul className="space-y-3">
              {RISKS.map((r, i) => (
                <Reveal as="li" key={r.id} delay={i * 80}>
                  <div className="group border border-line bg-card transition-all duration-300 hover:border-ink hover:shadow-[0_14px_30px_-18px_rgba(11,31,51,0.45)]">
                    <div className="flex items-center gap-3 border-b border-dashed border-line px-5 py-3">
                      <span className="kick rounded-sm bg-rustlight px-2 py-0.5 text-[0.55rem] text-rust">{r.id}</span>
                      <p className="text-[0.85rem] font-semibold leading-snug text-ink">{r.risk}</p>
                    </div>
                    <div className="flex items-start gap-3 px-5 py-3.5">
                      <IconArrow className="mt-0.5 h-4 w-4 shrink-0 rotate-90 text-moss transition-transform duration-300 group-hover:rotate-0 sm:rotate-0" />
                      <p className="text-[0.8rem] leading-relaxed text-ink/70">
                        <span className="kick mr-2 text-[0.52rem] text-moss">CONTROL</span>
                        {r.control}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        {/* GTM band */}
        <Reveal delay={100}>
          <div className="relative mt-16 overflow-hidden border-2 border-ink bg-ink text-paper">
            <div className="grid-dark absolute inset-0 opacity-50" aria-hidden />
            <div className="relative grid gap-8 p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:p-10">
              <span className="kick rounded-sm bg-tealbright px-2.5 py-1.5 text-[0.58rem] text-ink">
                Go-to-market
              </span>
              <div>
                <p className="disp text-[clamp(1.3rem,2.6vw,1.9rem)] leading-tight text-paper">
                  Sell as the <span className="text-tealbright">evidence & provenance layer</span> beneath
                  Estate Guardian and Assurance Gate.
                </p>
                <p className="mt-2 max-w-2xl text-[0.85rem] leading-relaxed text-fog">
                  Target regulated customers and MSPs that need repeatable handover documentation — the
                  passport is the artefact their contracts already demand.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:items-end">
                <span className="kick rounded-sm border border-linedark px-2.5 py-1.5 text-[0.55rem] text-paper/85">
                  Regulated enterprise
                </span>
                <span className="kick rounded-sm border border-linedark px-2.5 py-1.5 text-[0.55rem] text-paper/85">
                  MSP handovers
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
