import { PAIN_POINTS } from "../data";
import { Reveal, SectionHead } from "./Chrome";
import { IconLink } from "./Icons";

const LINKED = [
  "Ownership",
  "Source commit",
  "Dependencies",
  "Build artefact",
  "Permissions",
  "Testing",
  "Approvals",
  "Deployment",
  "Review dates",
];

export function Concept() {
  return (
    <section id="concept" className="ledger-light relative scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHead
          page="02"
          kicker="Concept"
          title={
            <>
              The provenance problem, <span className="text-teal">written down once.</span>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* left: concept */}
          <div>
            <Reveal>
              <p className="text-[1.05rem] leading-relaxed text-ink/80">
                Every custom Microsoft 365 application carries a story — who asked for it, what commit built
                it, what it may touch, who approved it, when it was last looked at. Today that story is
                scattered across wikis, tickets and institutional memory. The passport writes it down{" "}
                <strong className="font-semibold text-ink">once, verifiably, and for good</strong>.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-8 border-2 border-ink bg-card p-5">
                <p className="kick flex items-center gap-2 text-teal">
                  <IconLink className="h-4 w-4" />
                  One record links
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {LINKED.map((l, i) => (
                    <li key={l} className="flex items-center gap-2">
                      <span className="rounded-sm bg-paper2 px-2.5 py-1.5 font-mono text-[0.7rem] font-medium text-ink/80 transition-colors hover:bg-ink hover:text-tealbright">
                        {l}
                      </span>
                      {i < LINKED.length - 1 && (
                        <svg viewBox="0 0 12 8" className="h-2 w-3 text-teal" aria-hidden>
                          <path d="M0 4h10M7 1l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
                <div className="bg-card p-4">
                  <p className="disp-black text-2xl text-teal">Regulated</p>
                  <p className="mt-1 text-[0.78rem] leading-snug text-ink/65">
                    organisations & enterprise IT needing an auditable record.
                  </p>
                </div>
                <div className="bg-card p-4">
                  <p className="disp-black text-2xl text-teal">MSPs</p>
                  <p className="mt-1 text-[0.78rem] leading-snug text-ink/65">
                    & software suppliers delivering SPFx / Teams / Power Platform solutions.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* right: pain points ledger */}
          <div>
            <p className="kick mb-4 text-ink/50">Customer pain points — as heard, not as hoped</p>
            <ul className="space-y-3">
              {PAIN_POINTS.map((p, i) => (
                <Reveal as="li" key={p.n} delay={i * 90}>
                  <div className="group row-hover relative overflow-hidden border border-line bg-card p-5 pl-6 hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_14px_34px_-16px_rgba(11,31,51,0.4)]">
                    <span className="absolute inset-y-0 left-0 w-[3px] bg-line transition-colors group-hover:bg-teal" aria-hidden />
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="disp-black text-2xl text-paper2 transition-colors group-hover:text-tealbright">
                        {p.n}
                      </span>
                      <span className="stamp text-[0.55rem] text-rust/80">{p.tag}</span>
                    </div>
                    <h3 className="disp mt-2 text-[1.05rem] leading-snug text-ink">{p.title}</h3>
                    <p className="mt-2 text-[0.85rem] leading-relaxed text-ink/65">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
