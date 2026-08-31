import { useState } from "react";
import { PASSPORT_CLUSTERS, PASSPORT_FIELDS } from "../data";
import { FieldChip, Reveal, SectionHead } from "./Chrome";
import { IconDoc, IconWarn } from "./Icons";

export function Anatomy() {
  const [activeId, setActiveId] = useState(PASSPORT_FIELDS[0].id);
  const active = PASSPORT_FIELDS.find((f) => f.id === activeId) ?? PASSPORT_FIELDS[0];

  return (
    <section id="passport" className="scroll-mt-16 border-y-2 border-ink bg-paper2/70">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHead
          page="03"
          kicker="Canonical passport"
          title={
            <>
              Anatomy of <span className="text-teal">one passport.</span>
            </>
          }
          lede="Seventeen canonical fields in six clusters. Every row lands in an append-only event stream — corrections append, they never overwrite. Select a field to inspect its sample value and event history."
        />

        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          {/* field ledger */}
          <div>
            {PASSPORT_CLUSTERS.map((cluster) => {
              const fields = PASSPORT_FIELDS.filter((f) => f.cluster === cluster);
              const startIdx = PASSPORT_FIELDS.indexOf(fields[0]) + 1;
              return (
                <div key={cluster} className="mb-5">
                  <p className="kick mb-2 flex items-center gap-3 text-ink/45">
                    {cluster}
                    <span className="h-px flex-1 bg-line" aria-hidden />
                    <span>
                      {String(startIdx).padStart(2, "0")}–{String(startIdx + fields.length - 1).padStart(2, "0")}
                    </span>
                  </p>
                  <ul className="overflow-hidden rounded-sm border border-line bg-card">
                    {fields.map((f) => {
                      const idx = PASSPORT_FIELDS.indexOf(f) + 1;
                      const selected = f.id === activeId;
                      return (
                        <li key={f.id} className={idx > startIdx ? "border-t border-line" : ""}>
                          <button
                            onClick={() => setActiveId(f.id)}
                            aria-pressed={selected}
                            className={`row-hover group flex w-full items-center gap-3 px-4 py-2.5 text-left ${
                              selected ? "bg-ink text-paper" : "hover:bg-paper2"
                            }`}
                          >
                            <span
                              className={`font-mono text-[0.62rem] ${selected ? "text-tealbright" : "text-ink/40"}`}
                            >
                              {String(idx).padStart(2, "0")}
                            </span>
                            <span
                              className={`flex-1 font-mono text-[0.78rem] font-medium ${
                                selected ? "text-paper" : "text-ink/85"
                              }`}
                            >
                              {f.name}
                            </span>
                            <FieldChip status={f.status} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* detail panel */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <Reveal>
              <div className="border-2 border-ink bg-card shadow-[8px_8px_0_0_rgba(11,31,51,0.16)]">
                <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-5 py-3">
                  <p className="kick text-[0.6rem] text-tealbright">Passport field · {active.cluster}</p>
                  <span className="kick rounded-sm border border-linedark px-2 py-0.5 text-[0.55rem] text-fog">
                    Append-only
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="disp text-xl text-ink">{active.name}</h3>
                  <div className="mt-4 rounded-sm border border-line bg-paper px-3.5 py-3">
                    <p className="kick text-[0.5rem] text-ink/45">Sample value</p>
                    <p className="mt-1.5 break-words font-mono text-[0.74rem] leading-relaxed text-teal">
                      {active.sample}
                    </p>
                  </div>
                  <p className="mt-4 text-[0.86rem] leading-relaxed text-ink/70">{active.note}</p>

                  <p className="kick mt-6 flex items-center gap-2 text-ink/45">
                    <IconDoc className="h-4 w-4" />
                    Event history
                  </p>
                  <ul className="mt-3 space-y-2">
                    {active.events.map((e, i) => (
                      <li
                        key={i}
                        className="flex gap-3 border-l-2 border-teal/50 bg-paper px-3 py-2 transition-colors hover:border-teal"
                      >
                        <span className="shrink-0 font-mono text-[0.62rem] text-ink/45">{e.t}</span>
                        <span className="min-w-0">
                          <span className="font-mono text-[0.62rem] font-semibold text-ink/70">{e.actor}</span>{" "}
                          <span className="text-[0.72rem] text-ink/70">{e.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-6 flex items-start gap-3 border-l-[3px] border-rust bg-rustlight/60 px-4 py-3.5">
                <IconWarn className="mt-0.5 h-5 w-5 shrink-0 text-rust" />
                <p className="text-[0.78rem] leading-relaxed text-ink/75">
                  <strong className="font-semibold text-rust">Provenance honesty rule.</strong> We do not claim
                  cryptographic provenance unless the complete source → build → artefact chain is actually
                  verified. Anything else is clearly badged as <em>self-attested</em>.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
