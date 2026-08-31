import type { CSSProperties, ReactNode } from "react";
import { useInView, useScrollProgress } from "../hooks";
import type { FieldStatus, RegistryStatus } from "../data";

/* ---------------- reveal wrapper ---------------- */

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "tr";
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      className={`rv ${inView ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* ---------------- top bar ---------------- */

const NAV = [
  { href: "#concept", label: "Concept" },
  { href: "#passport", label: "Passport" },
  { href: "#registry", label: "Registry" },
  { href: "#scope", label: "Scope" },
  { href: "#architecture", label: "Architecture" },
  { href: "#pricing", label: "Pricing" },
  { href: "#plan", label: "90-Day" },
  { href: "#kpis", label: "KPIs" },
  { href: "#risks", label: "Risks" },
];

export function TopBar() {
  const progress = useScrollProgress();
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink text-paper">
      <div className="flex h-12 items-center gap-4 border-b border-linedark/60 px-4 sm:px-6 lg:px-10">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <svg viewBox="0 0 22 22" className="h-5 w-5 text-tealbright" aria-hidden>
            <rect x="1.5" y="3" width="19" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="8" cy="9.5" r="2.4" fill="currentColor" />
            <path d="M4.5 16c.8-2.2 2.4-3.2 3.5-3.2S10.7 13.8 11.5 16" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M14 7h4.5M14 10.2h4.5M14 13.4h3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="disp text-[0.82rem] tracking-tight text-paper">
            M365 <span className="text-tealbright">APP PASSPORT</span>
          </span>
        </a>
        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Document sections">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="kick px-2.5 py-1.5 text-[0.6rem] text-fog transition-colors hover:text-tealbright"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-3 lg:ml-0">
          <span className="kick hidden text-[0.6rem] text-fog sm:inline">Modern365 Assurance</span>
          <span className="kick rounded-sm border border-amber/70 bg-amber/15 px-2 py-0.5 text-[0.6rem] text-[#e8b45f]">
            Draft v0.5
          </span>
        </div>
      </div>
      <div className="h-[2.5px] w-full bg-ink2">
        <div
          className="h-full bg-tealbright transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </header>
  );
}

/* ---------------- section heading ---------------- */

export function SectionHead({
  page,
  kicker,
  title,
  lede,
  dark = false,
}: {
  page: string;
  kicker: string;
  title: ReactNode;
  lede?: string;
  dark?: boolean;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`rv ${inView ? "in" : ""} mb-10 lg:mb-14`}>
      <div className="flex items-center gap-3">
        <span
          className={`kick rounded-sm px-2 py-1 ${
            dark ? "bg-linedark text-tealbright" : "bg-ink text-paper"
          }`}
        >
          PG.{page}
        </span>
        <span className={`kick ${dark ? "text-fog" : "text-teal"}`}>{kicker}</span>
        <span className={`h-[3px] w-10 ${dark ? "bg-tealbright" : "bg-teal"}`} aria-hidden />
      </div>
      <h2
        className={`disp mt-4 max-w-3xl text-[clamp(1.7rem,4.2vw,3rem)] leading-[1.04] ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p className={`mt-4 max-w-2xl text-[0.98rem] leading-relaxed ${dark ? "text-fog" : "text-ink/70"}`}>
          {lede}
        </p>
      )}
    </div>
  );
}

/* ---------------- status chips ---------------- */

const FIELD_CHIP: Record<FieldStatus, { label: string; cls: string }> = {
  verified: { label: "Verified", cls: "bg-mosslight text-moss border-moss/40" },
  attested: { label: "Self-attested", cls: "bg-amberlight text-amber border-amber/40" },
  computed: { label: "Computed", cls: "bg-slatebluelight text-slateblue border-slateblue/40" },
  scheduled: { label: "Scheduled", cls: "bg-paper2 text-ink/60 border-line" },
};

export function FieldChip({ status }: { status: FieldStatus }) {
  const c = FIELD_CHIP[status];
  return (
    <span className={`kick inline-block rounded-sm border px-1.5 py-0.5 text-[0.55rem] ${c.cls}`}>{c.label}</span>
  );
}

const REG_CHIP: Record<RegistryStatus, { label: string; cls: string; dot: string }> = {
  verified: { label: "Verified", cls: "bg-mosslight text-moss", dot: "bg-moss" },
  attested: { label: "Self-attested", cls: "bg-amberlight text-amber", dot: "bg-amber" },
  due: { label: "Review due", cls: "bg-amberlight text-amber", dot: "bg-amber" },
  exception: { label: "Exception", cls: "bg-rustlight text-rust", dot: "bg-rust" },
};

export function RegistryChip({ status }: { status: RegistryStatus }) {
  const c = REG_CHIP[status];
  return (
    <span className={`kick inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[0.55rem] ${c.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} aria-hidden />
      {c.label}
    </span>
  );
}

/* ---------------- footer ---------------- */

export function Footer() {
  return (
    <footer className="border-t-4 border-teal bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="disp text-2xl">
              Modern365 Assurance <span className="text-tealbright">— planning document</span>
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-fog">
              Prepared as a lean £5,000-startup planning document. Pricing, costs and revenue examples on this
              page are <strong className="text-paper">planning estimates rather than guarantees</strong>. No
              cryptographic provenance is claimed unless the complete source → build → artefact chain is
              actually verified.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="kick mb-3 text-fog">Document</p>
              <ul className="space-y-2 text-fog">
                <li>Ref · M365-DP-005</li>
                <li>Version · 0.5 draft</li>
                <li>Pages · 01–05</li>
                <li>Workload · SPFx first</li>
              </ul>
            </div>
            <div>
              <p className="kick mb-3 text-fog">Contents</p>
              <ul className="space-y-2">
                {NAV.slice(0, 5).map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="link-underline text-fog hover:text-tealbright">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-linedark pt-6 sm:flex-row sm:items-center">
          <p className="kick text-[0.6rem] text-fog">
            © 2026 Modern365 Assurance · Interactive planning artefact · Estimates ≠ guarantees
          </p>
          <a href="#top" className="kick link-underline text-[0.6rem] text-tealbright">
            ↑ Return to cover
          </a>
        </div>
      </div>
    </footer>
  );
}
