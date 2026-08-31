import { useMemo, useState } from "react";
import { REGISTRY_APPS, type RegistryStatus } from "../data";
import { RegistryChip, Reveal, SectionHead } from "./Chrome";
import { IconSearch } from "./Icons";

const FILTERS: { key: RegistryStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "verified", label: "Verified" },
  { key: "attested", label: "Self-attested" },
  { key: "due", label: "Review due" },
  { key: "exception", label: "Exception" },
];

export function Registry() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<RegistryStatus | "all">("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REGISTRY_APPS.filter((a) => {
      const matches =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.owner.toLowerCase().includes(q) ||
        a.dept.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q);
      const statusOk = filter === "all" || a.status === filter;
      return matches && statusOk;
    });
  }, [query, filter]);

  return (
    <section id="registry" className="ledger-dark scroll-mt-16 py-20 text-paper lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHead
          dark
          page="03"
          kicker="Registry · live sample"
          title={
            <>
              Search the estate <span className="text-tealbright">like an auditor would.</span>
            </>
          }
          lede="The MVP ships a searchable registry over every passport. This is sample data from a fictitious tenant — filter by name, owner, department or passport ID."
        />

        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <label className="relative block w-full max-w-md">
              <span className="sr-only">Search passports</span>
              <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fog" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, owner, department…"
                className="w-full rounded-sm border border-linedark bg-ink2 py-3 pl-10 pr-4 font-mono text-[0.8rem] text-paper placeholder:text-fog/60 focus:border-tealbright focus:outline-none"
              />
            </label>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  aria-pressed={filter === f.key}
                  className={`chip-btn kick rounded-sm border px-3 py-1.5 text-[0.58rem] ${
                    filter === f.key
                      ? "border-tealbright bg-tealbright text-ink"
                      : "border-linedark text-fog hover:border-fog hover:text-paper"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-6 overflow-x-auto border border-linedark bg-ink2/60">
            <table className="w-full min-w-[52rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-linedark">
                  {["Passport", "Owner", "Workload", "Package SHA-256", "Perms", "Last review", "Next review", "Status"].map(
                    (h) => (
                      <th key={h} className="kick px-4 py-3 text-[0.55rem] text-fog">
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => (
                  <tr
                    key={a.id}
                    className="row-hover border-b border-linedark/60 last:border-b-0 hover:bg-ink3/60"
                  >
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-[0.8rem] font-semibold text-paper">{a.name}</p>
                      <p className="mt-0.5 font-mono text-[0.6rem] text-fog">
                        {a.id} · {a.dept}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-[0.78rem] text-paper/85">{a.owner}</td>
                    <td className="px-4 py-3.5 font-mono text-[0.68rem] text-fog">{a.workload}</td>
                    <td className="px-4 py-3.5 font-mono text-[0.68rem] text-tealbright">{a.sha}…</td>
                    <td className="px-4 py-3.5 font-mono text-[0.72rem] text-paper/85">{a.perms}</td>
                    <td className="px-4 py-3.5 font-mono text-[0.68rem] text-fog">{a.lastReview}</td>
                    <td className="px-4 py-3.5 font-mono text-[0.68rem] text-fog">{a.nextReview}</td>
                    <td className="px-4 py-3.5">
                      <RegistryChip status={a.status} />
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-14 text-center">
                      <p className="disp text-xl text-paper">No passports match.</p>
                      <p className="mt-2 font-mono text-[0.72rem] text-fog">
                        Try “expense”, “Kaur” or clear the status filter.
                      </p>
                      <button
                        onClick={() => {
                          setQuery("");
                          setFilter("all");
                        }}
                        className="chip-btn kick mt-5 rounded-sm border border-tealbright px-4 py-2 text-[0.6rem] text-tealbright hover:bg-tealbright hover:text-ink"
                      >
                        Reset search
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="kick text-[0.6rem] text-fog" aria-live="polite">
            Showing {rows.length} of {REGISTRY_APPS.length} passports · fictitious tenant “Contoso”
          </p>
          <p className="kick text-[0.6rem] text-fog">
            Expiry engine flags <span className="text-[#e8b45f]">review due</span> and{" "}
            <span className="text-[#e58a7d]">exceptions</span> automatically
          </p>
        </div>
      </div>
    </section>
  );
}
