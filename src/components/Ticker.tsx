import { TICKER_EVENTS } from "../data";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {TICKER_EVENTS.map((ev, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-5 font-mono text-[0.68rem] text-fog">{ev}</span>
          <svg viewBox="0 0 8 8" className="h-2 w-2 text-teal" aria-hidden>
            <rect x="1" y="1" width="6" height="6" transform="rotate(45 4 4)" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="border-y border-linedark bg-ink2 py-3" role="marquee" aria-label="Sample passport event stream">
      <div className="flex items-center gap-4">
        <span className="kick ml-4 flex shrink-0 items-center gap-2 border-r border-linedark pr-4 text-[0.6rem] text-tealbright sm:ml-6 lg:ml-10">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-tealbright" aria-hidden />
          Event stream
        </span>
        <div className="marquee flex-1">
          <div className="marquee-track">
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
