import { SCOPE_ITEMS } from "../data";
import { Reveal, SectionHead } from "./Chrome";
import { IconCheck, IconFingerprint } from "./Icons";

export function Scope() {
  return (
    <section id="scope" className="ledger-light scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <SectionHead
          page="03"
          kicker="MVP scope"
          title={
            <>
              Ten capabilities. <span className="text-teal">Six survive a £5k proof.</span>
            </>
          }
          lede="The £5,000 budget funds an SPFx-only proof with manual evidence ingestion. Everything else lands in the 6–8 week MVP once the offer is validated."
        />

        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <ul className="grid gap-3 sm:grid-cols-2">
            {SCOPE_ITEMS.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 80}>
                <div className="group row-hover flex h-full flex-col border border-line bg-card p-5 hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_14px_30px_-18px_rgba(11,31,51,0.45)]">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center border-2 ${
                        item.tier === "proof" ? "border-moss text-moss" : "border-ink/30 text-ink/40"
                      } transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110`}
                    >
                      <IconCheck className="h-4 w-4" />
                    </span>
                    <span
                      className={`kick rounded-sm px-2 py-1 text-[0.52rem] ${
                        item.tier === "proof" ? "bg-mosslight text-moss" : "bg-ink text-tealbright"
                      }`}
                    >
                      {item.tier === "proof" ? "£5k proof" : "MVP"}
                    </span>
                  </div>
                  <h3 className="disp mt-4 text-[1rem] leading-snug text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-ink/60">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="lg:sticky lg:top-20 lg:self-start">
            <Reveal>
              <div className="border-2 border-ink bg-ink p-6 text-paper">
                <p className="kick flex items-center gap-2 text-tealbright">
                  <IconFingerprint className="h-4 w-4" />
                  Indicative build cost
                </p>
                <div className="mt-5 space-y-5">
                  <div className="border-b border-linedark pb-5">
                    <p className="disp-black text-4xl text-tealbright">£8k–£20k</p>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-fog">
                      Equivalent MVP effort — registry, fingerprinting, evidence capture, policy engine and
                      passport view.
                    </p>
                  </div>
                  <div>
                    <p className="disp-black text-4xl text-paper">£5k</p>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-fog">
                      Funds an <strong className="text-paper">SPFx-only proof</strong> with manual evidence
                      ingestion — enough to open honest passports and validate the offer.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 border-l-[3px] border-teal bg-card px-4 py-3 text-[0.78rem] leading-relaxed text-ink/70">
                <strong className="font-semibold text-ink">Rule of the build:</strong> automate only the
                repeated, high-value steps — measured in delivery hours, never in vibes.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
