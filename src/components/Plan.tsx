import { useEffect, useRef, useState } from "react";
import { PHASES, TIMELINE } from "../data";
import { Reveal, SectionHead } from "./Chrome";

function Timeline() {
  return (
    <div>
      <div className="relative grid gap-8 lg:grid-cols-3 lg:gap-6">
        <span className="absolute left-[9px] top-2 hidden h-full w-[2px] bg-line lg:left-0 lg:top-[9px] lg:h-[2px] lg:w-full" aria-hidden />
        {TIMELINE.map((t, i) => (
          <Reveal key={t.title} delay={i * 110}>
            <div className="group relative pl-8 lg:pl-0 lg:pt-10">
              <span
                className="absolute left-0 top-1 h-5 w-5 border-2 border-teal bg-paper transition-colors group-hover:bg-teal lg:left-0 lg:top-0"
                aria-hidden
              />
              <p className="disp-black text-3xl text-teal lg:text-4xl">{t.span}</p>
              <h3 className="disp mt-2 text-lg text-ink">{t.title}</h3>
              <p className="mt-2 max-w-xs text-[0.82rem] leading-relaxed text-ink/65">{t.body}</p>
              <span className="kick mt-3 inline-block rounded-sm bg-ink px-2 py-1 text-[0.55rem] text-tealbright">
                {t.cost}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function Plan() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = refs.current.findIndex((r) => r === e.target);
            if (idx >= 0) setActive(idx);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id="plan" className="scroll-mt-16 border-y-2 border-ink bg-paper2/70 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHead
          page="04"
          kicker="Indicative timeline"
          title={
            <>
              Crawl in weeks, <span className="text-teal">walk in months.</span>
            </>
          }
          lede="A 6–8 week MVP proves the register; the mature SPFx version earns the subscriptions; cross-workload support waits until the platform credibility is banked."
        />

        <Timeline />

        {/* 90-day plan: sticky rail */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <p className="kick text-teal">90-day execution plan</p>
              <p className="disp-black mt-3 text-[clamp(3rem,7vw,5.5rem)] leading-none text-ink">
                {String(active + 1).padStart(2, "0")}
                <span className="text-line">/03</span>
              </p>
              <p className="disp mt-2 text-xl text-ink/80">{PHASES[active].days}</p>
              <p className="mt-1 max-w-xs text-[0.85rem] leading-relaxed text-ink/60">{PHASES[active].goal}</p>

              <div className="mt-8 space-y-2" role="tablist" aria-label="Plan phases">
                {PHASES.map((p, i) => (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={active === i}
                    onClick={() =>
                      refs.current[i]?.scrollIntoView({
                        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                          ? "auto"
                          : "smooth",
                        block: "center",
                      })
                    }
                    className={`chip-btn flex w-full items-center gap-3 border px-4 py-3 text-left ${
                      active === i
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-card text-ink/70 hover:border-ink/50"
                    }`}
                  >
                    <span className={`font-mono text-[0.65rem] ${active === i ? "text-tealbright" : "text-ink/40"}`}>
                      {p.days}
                    </span>
                    <span className="disp flex-1 text-[0.9rem]">{p.title}</span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        i <= active ? "bg-teal" : "bg-line"
                      }`}
                      aria-hidden
                    />
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-8">
            {PHASES.map((p, i) => (
              <div
                key={p.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
              >
                <Reveal>
                  <article
                    className={`border-2 bg-card p-6 transition-colors duration-300 lg:p-8 ${
                      active === i ? "border-ink shadow-[8px_8px_0_0_rgba(11,31,51,0.18)]" : "border-line"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="kick rounded-sm bg-teal px-2.5 py-1 text-[0.58rem] text-paper">
                        {p.days}
                      </span>
                      <span className="kick text-[0.58rem] text-ink/40">Phase {i + 1} of 3</span>
                    </div>
                    <h3 className="disp mt-4 text-2xl text-ink">{p.title}</h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-ink/65">{p.goal}</p>
                    <ul className="mt-5 space-y-2.5">
                      {p.items.map((item) => (
                        <li key={item} className="flex gap-3 text-[0.85rem] leading-relaxed text-ink/80">
                          <svg viewBox="0 0 14 14" className="mt-1 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden>
                            <path d="M2 7h8M7 3.5L10.5 7 7 10.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 border-t border-dashed border-line pt-4 font-mono text-[0.68rem] text-teal">
                      ⌁ {p.measure}
                    </p>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
