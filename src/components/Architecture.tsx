import type { ReactNode } from "react";
import { INTEGRATIONS, PIPELINE_NODES } from "../data";
import { Reveal, SectionHead } from "./Chrome";
import {
  IconAzure,
  IconFlow,
  IconGraph,
  IconList,
  IconSharepoint,
  IconTeams,
} from "./Icons";

const ICONS: Record<string, ReactNode> = {
  sharepoint: <IconSharepoint className="h-6 w-6" />,
  graph: <IconGraph className="h-6 w-6" />,
  list: <IconList className="h-6 w-6" />,
  teams: <IconTeams className="h-6 w-6" />,
  flow: <IconFlow className="h-6 w-6" />,
  azure: <IconAzure className="h-6 w-6" />,
};

function FlowArrow({ delay }: { delay: number }) {
  return (
    <div className="rv in flex items-center justify-center py-1 lg:py-0" style={{ transitionDelay: `${delay}ms` }}>
      <svg viewBox="0 0 48 12" className="h-3 w-12 rotate-90 text-tealbright lg:rotate-0" aria-hidden>
        <path d="M2 6h40" stroke="currentColor" strokeWidth="1.6" className="flowdash" />
        <path d="M38 2l6 4-6 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

export function Architecture() {
  return (
    <section id="architecture" className="ledger-dark scroll-mt-16 border-y-2 border-ink py-20 text-paper lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHead
          dark
          page="04"
          kicker="Technical architecture"
          title={
            <>
              Evidence in, <span className="text-tealbright">verdicts out.</span>
            </>
          }
          lede="Source and CI evidence plus package fingerprints flow through an append-only passport event model into a policy engine — surfaced through an admin dashboard and closed out where people already work: Teams and Power Automate."
        />

        {/* pipeline */}
        <div className="flex flex-col gap-1 lg:items-stretch lg:gap-2">
          {PIPELINE_NODES.map((node, i) => (
            <div key={node.n} className="contents">
              <Reveal delay={i * 70} className="min-w-0 flex-1">
                <div className="group h-full border border-linedark bg-ink2/80 p-4 transition-colors hover:border-tealbright/70 hover:bg-ink3">
                  <div className="flex items-center justify-between">
                    <span className="disp-black text-lg text-tealbright">{node.n}</span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${i < 3 ? "bg-tealbright" : "bg-linedark"} transition-colors group-hover:bg-tealbright`}
                      aria-hidden
                    />
                  </div>
                  <h3 className="disp mt-2 text-[0.92rem] leading-tight text-paper">{node.title}</h3>
                  <p className="mt-2 text-[0.72rem] leading-relaxed text-fog">{node.body}</p>
                </div>
              </Reveal>
              {i < PIPELINE_NODES.length - 1 && (
                <div className="shrink-0 lg:self-center">
                  <FlowArrow delay={i * 70 + 40} />
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="kick mt-4 text-[0.6rem] text-fog">
          Read left → right · evidence flows one way · every stage appends to the passport event stream
        </p>

        {/* integrations */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Reveal>
              <h3 className="disp text-2xl text-paper">
                Microsoft 365 <span className="text-tealbright">integration</span>
              </h3>
              <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-fog">
                Lean first: SharePoint lists carry MVP configuration and evidence with zero servers. Azure
                arrives only when the economics demand it.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-8 border border-linedark bg-ink2/70 p-5">
                <p className="kick text-[0.6rem] text-[#e8b45f]">GA gate</p>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-fog">
                  Azure-hosted services are introduced at GA — and only when{" "}
                  <strong className="text-paper">multi-tenancy, background jobs or secure secret storage</strong>{" "}
                  justify them. Not before.
                </p>
              </div>
            </Reveal>
          </div>

          <ul className="grid gap-px border border-linedark bg-linedark/50 sm:grid-cols-2">
            {INTEGRATIONS.map((it, i) => (
              <Reveal as="li" key={it.title} delay={i * 60} className="h-full">
                <div className="group h-full bg-ink p-5 transition-colors hover:bg-ink3">
                  <span className="inline-flex text-tealbright transition-transform duration-300 group-hover:-translate-y-1">
                    {ICONS[it.icon]}
                  </span>
                  <h4 className="disp mt-3 text-[0.95rem] text-paper">{it.title}</h4>
                  <p className="mt-1.5 text-[0.75rem] leading-relaxed text-fog">{it.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
