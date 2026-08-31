import { useRef, useState } from "react";
import { useInView, usePrefersReducedMotion, useScramble } from "../hooks";

const SHA_TARGET = "9f3a2c8841d7e0b5c6a2f4e8d1093b7ac5e6f208d14b39c7a8e5f1d02c6b94e3";

/* Deterministic QR-like matrix drawn from the fingerprint. */
function QrMatrix({ seed, size = 96 }: { seed: string; size?: number }) {
  const cells: boolean[] = [];
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = (Math.imul(h, 31) + seed.charCodeAt(i)) >>> 0;
  const finder = (r: number, c: number, or_: number, oc: number) => {
    const rr = r - or_;
    const cc = c - oc;
    if (rr < 0 || rr > 6 || cc < 0 || cc > 6) return null;
    return rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4);
  };
  for (let r = 0; r < 21; r++) {
    for (let c = 0; c < 21; c++) {
      const f = finder(r, c, 0, 0) ?? finder(r, c, 0, 14) ?? finder(r, c, 14, 0);
      if (f !== null) {
        cells.push(f);
        continue;
      }
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      cells.push(((h >>> 17) & 1) === 1);
    }
  }
  return (
    <svg viewBox="0 0 21 21" width={size} height={size} aria-hidden className="shrink-0" shapeRendering="crispEdges">
      {cells.map((on, i) =>
        on ? <rect key={i} x={i % 21} y={Math.floor(i / 21)} width="1" height="1" fill="currentColor" /> : null
      )}
    </svg>
  );
}

/* Passport card with pointer tilt. */
function PassportCard() {
  const prm = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const sha = useScramble(SHA_TARGET, inView);
  const frame = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (prm || !frame.current) return;
    const r = frame.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  return (
    <div ref={ref} className="floaty" onMouseMove={onMove} onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}>
      <div
        ref={frame}
        className="transition-transform duration-200 ease-out will-change-transform"
        style={{ transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      >
        <article
          aria-label="Specimen M365 App Passport for expense-approvals-webpart"
          className="relative w-[min(24rem,100%)] overflow-hidden rounded-md border border-line bg-card text-ink shadow-[0_30px_70px_-18px_rgba(4,14,26,0.65)]"
        >
          {/* perforated spine */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-3 w-px border-l-2 border-dashed border-line"
          />
          <div className="pl-8 pr-5 pt-5">
            <header className="flex items-start justify-between gap-3 border-b-2 border-ink pb-3">
              <div>
                <p className="disp-black text-[0.95rem] leading-none">M365 APP PASSPORT</p>
                <p className="kick mt-1.5 text-[0.55rem] text-ink/60">Customisation digital passport · specimen</p>
              </div>
              <span className="kick rounded-sm bg-ink px-1.5 py-1 text-[0.55rem] text-tealbright">Nº 0042</span>
            </header>

            <div className="flex gap-4 pt-4">
              <div className="min-w-0 flex-1">
                <p className="kick text-[0.55rem] text-teal">Application</p>
                <p className="mt-1 font-mono text-[0.92rem] font-semibold leading-tight">
                  expense-approvals-
                  <br />
                  webpart
                  <span className="ml-1.5 rounded-sm bg-paper2 px-1 py-0.5 text-[0.6rem] font-medium text-ink/70">
                    v2.3.1
                  </span>
                </p>
                <dl className="mt-3 space-y-1.5 text-[0.68rem]">
                  <div className="flex gap-2">
                    <dt className="kick w-14 shrink-0 pt-0.5 text-[0.5rem] text-ink/50">OWNER</dt>
                    <dd>M. Adeyemi · Finance Ops</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="kick w-14 shrink-0 pt-0.5 text-[0.5rem] text-ink/50">TECH</dt>
                    <dd>J. Kaur · M365 Platform</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="kick w-14 shrink-0 pt-0.5 text-[0.5rem] text-ink/50">WORKLOAD</dt>
                    <dd>SPFx 1.19 · SharePoint Online</dd>
                  </div>
                </dl>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-ink">
                <QrMatrix seed={SHA_TARGET} />
                <span className="kick text-[0.5rem] text-ink/50">DEEP-LINK</span>
              </div>
            </div>

            <div className="relative mt-4 rounded-sm border border-line bg-paper px-3 py-2.5">
              <p className="kick text-[0.5rem] text-ink/50">Package SHA-256 · computed from artefact</p>
              <p className="mt-1.5 break-all font-mono text-[0.6rem] leading-relaxed text-teal">{sha}</p>
              <span
                className={`stamp absolute -right-2 -top-3 text-[0.55rem] text-moss ${
                  inView ? "stamp-thump" : "opacity-0"
                }`}
              >
                Fingerprint match
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 pb-1 text-[0.62rem]">
              <span className="font-mono text-ink/70">commit 7c41f0e</span>
              <span className="text-line">|</span>
              <span className="font-mono text-ink/70">contoso-dev/expense-approvals</span>
              <span className="text-line">|</span>
              <span className="font-mono text-ink/70">142 deps · SBOM ✓</span>
            </div>

            <div className="relative mt-2 mb-4 flex items-center justify-between">
              <span
                className={`stamp text-[0.6rem] text-moss ${inView ? "stamp-thump" : "opacity-0"}`}
                style={{ animationDelay: "0.25s" }}
              >
                Chain verified
              </span>
              <span className="stamp rotate-2 text-[0.55rem] text-amber">Review 14 Aug 2026</span>
            </div>
          </div>

          {/* MRZ strip */}
          <div className="border-t-2 border-ink bg-paper2 px-4 py-2.5">
            <p className="mrz text-[0.58rem] font-medium text-ink/80">P&lt;GBREXPENSE-APPROVALS-WEBPART&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>
            <p className="mrz text-[0.58rem] font-medium text-ink/80">APP0042&lt;&lt;SPFX&lt;&lt;2.3.1&lt;&lt;9F3A2C&lt;&lt;260814&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>
          </div>
        </article>

        {/* floating evidence pill */}
        <div className="pointer-events-none absolute -left-6 top-24 hidden rotate-[-4deg] items-center gap-2 rounded-sm border border-linedark bg-ink2 px-3 py-2 shadow-lg sm:flex">
          <span className="pulse-dot h-2 w-2 rounded-full bg-tealbright" aria-hidden />
          <span className="kick text-[0.55rem] text-paper">Append-only · 23 events</span>
        </div>
      </div>
    </div>
  );
}

const COVER_META = [
  ["Ref", "M365-DP-005"],
  ["Version", "0.5 · draft"],
  ["Workload", "SPFx first"],
  ["Start budget", "£5,000"],
  ["MVP", "6–8 weeks"],
];

const HERO_CHIPS = ["SPFx first", "Append-only events", "SHA-256 fingerprint", "Verified ≠ self-attested"];

const STATS = [
  ["17", "canonical passport fields"],
  ["1", "artefact fingerprint per package"],
  ["0", "claims of provenance without proof"],
  ["T-30", "review reminders, automated"],
];

export function Hero() {
  const [l1, in1] = useInView<HTMLSpanElement>(0.4);
  const [l2, in2] = useInView<HTMLSpanElement>(0.4);

  return (
    <section id="top" className="ledger-dark relative overflow-hidden pt-12 text-paper">
      <div className="grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-10 lg:pt-20">
        {/* document cover meta strip */}
        <div className="rv in mb-14 grid grid-cols-2 divide-x divide-linedark/70 border border-linedark/70 sm:grid-cols-5">
          {COVER_META.map(([k, v]) => (
            <div key={k} className="px-4 py-3">
              <p className="kick text-[0.55rem] text-fog">{k}</p>
              <p className="mt-1 font-mono text-[0.8rem] font-medium text-paper">{v}</p>
            </div>
          ))}
        </div>

        <div className="grid items-start gap-14 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <span className="kick text-tealbright">Modern365 Assurance · Product brief Nº 5</span>
              <span className="flex items-center gap-2">
                <span className="pulse-dot h-2 w-2 rounded-full bg-tealbright" aria-hidden />
                <span className="kick text-[0.6rem] text-fog">Planning document — live specimen</span>
              </span>
            </div>

            <h1 className="disp-black text-[clamp(2.4rem,6.2vw,4.6rem)] leading-[0.98] text-paper">
              <span ref={l1} className={`rv-line ${in1 ? "in" : ""}`}>
                <span>Every customisation,</span>
              </span>
              <span ref={l2} className={`rv-line ${in2 ? "in" : ""}`}>
                <span>
                  one <span className="text-tealbright">verifiable passport.</span>
                </span>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-fog">
              A digital passport for each custom Microsoft 365 application — initially SPFx — linking{" "}
              <strong className="font-semibold text-paper">ownership, source commit, dependencies, build artefact</strong>
              , permissions, testing, approvals, deployment and review dates into one verifiable lifecycle record.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {HERO_CHIPS.map((c) => (
                <span key={c} className="kick rounded-sm border border-linedark bg-ink2/80 px-2.5 py-1.5 text-[0.6rem] text-paper/85">
                  {c}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#passport"
                className="group inline-flex items-center gap-3 rounded-sm bg-tealbright px-5 py-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-paper"
              >
                Inspect the anatomy
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M12 4v15M6 13.5L12 19l6-5.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#registry" className="link-underline font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-tealbright">
                Search the sample registry
              </a>
            </div>

            <p className="mt-10 max-w-xl border-l-[3px] border-amber/80 bg-ink2/60 px-4 py-3 text-[0.78rem] leading-relaxed text-fog">
              <strong className="font-semibold text-[#e8b45f]">Planning estimates, not guarantees.</strong>{" "}
              Pricing, costs and revenue examples in this document are planning figures for a lean
              £5,000-startup — and no cryptographic provenance is claimed unless the full source → build →
              artefact chain is actually verified.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end lg:pr-6">
            <PassportCard />
          </div>
        </div>

        {/* stat strip */}
        <div className="grid grid-cols-2 gap-px border-t border-linedark/70 bg-linedark/40 lg:grid-cols-4">
          {STATS.map(([n, label]) => (
            <div key={label} className="group bg-ink px-5 py-6 transition-colors hover:bg-ink2">
              <p className="disp-black text-3xl text-tealbright transition-transform duration-300 group-hover:-translate-y-1 lg:text-4xl">
                {n}
              </p>
              <p className="mt-2 text-[0.78rem] leading-snug text-fog">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
