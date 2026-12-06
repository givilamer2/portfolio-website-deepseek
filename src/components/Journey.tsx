import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { MapPin } from "lucide-react";
import {
  journeyFilters,
  journeyStops,
  type JourneyKind,
  type JourneyStop,
} from "../data/profile";
import { JourneyGantt } from "./JourneyGantt";
import { JourneyMap } from "./JourneyMap";
import { SectionHead } from "./SectionHead";

const kindLabel: Record<JourneyKind, string> = {
  study: "Study",
  work: "Work",
  travel: "Travel",
  award: "Award",
  project: "Project",
};

function TimelineStop({
  stop,
  active,
  onSelect,
  index,
}: {
  stop: JourneyStop;
  active: boolean;
  onSelect: (id: string) => void;
  index: number;
}) {
  return (
    <button
      type="button"
      id={`stop-${stop.id}`}
      className={`stop-card stop-card--${stop.kind} ${active ? "is-active" : ""}`}
      onClick={() => onSelect(stop.id)}
      aria-pressed={active}
      style={{ "--reveal-delay": `${Math.min(index, 5) * 40}ms` } as CSSProperties}
    >
      <span className="stop-card__date">{stop.date}</span>
      <span className="stop-card__body">
        <span className="stop-card__meta">
          <span className={`type-tag type-tag--${stop.kind}`}>{kindLabel[stop.kind]}</span>
          <span>{stop.place}</span>
        </span>
        <span className="stop-card__title">{stop.title}</span>
        <span className="stop-card__desc">{stop.description}</span>
      </span>
      <span className="stop-card__icon" aria-hidden="true">
        <MapPin size={16} strokeWidth={1.7} />
      </span>
    </button>
  );
}

export function Journey() {
  const [filter, setFilter] = useState<"all" | JourneyKind>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [fitNonce, setFitNonce] = useState(0);

  const filteredStops = useMemo(
    () => (filter === "all" ? journeyStops : journeyStops.filter((stop) => stop.kind === filter)),
    [filter],
  );

  const activeStop = journeyStops.find((stop) => stop.id === activeId) ?? null;

  useEffect(() => {
    if (activeId && !filteredStops.some((stop) => stop.id === activeId)) {
      setActiveId(null);
    }
  }, [activeId, filteredStops]);

  const handleFilter = (next: "all" | JourneyKind) => {
    setFilter(next);
    setActiveId(null);
    setFitNonce((value) => value + 1);
  };

  const handleGanttSelect = (stopId: string) => {
    setFilter("all");
    setActiveId(stopId);
    setFitNonce((value) => value + 1);
    window.setTimeout(() => {
      document.getElementById("journey-map")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  const handleReset = () => {
    setActiveId(null);
    setFitNonce((value) => value + 1);
  };

  return (
    <section className="section section--journey" id="journey">
      <div className="shell">
        <SectionHead
          number="02"
          eyebrow="The long way round"
          title={
            <>
              A map is just a timeline
              <br />
              with better scenery.
            </>
          }
          intro={
            <>
              Two gap years, one backpack, a few university programmes and a lot of trains. Pick a
              stop to see where it happened.
            </>
          }
        />

        <div className="journey-note" data-reveal>
          <span className="eyebrow">The gap years / 2022 — 2024</span>
          <p>
            Between SUTD and Twente: volunteering in Vietnam, mountaineering training in India,
            cultural exchange in Indonesia, and a solo train loop from the Netherlands up to Norway
            and back down to Rome and Greece.
          </p>
        </div>

        <JourneyGantt activeId={activeId} onSelect={handleGanttSelect} />

        <div className="journey-layout">
          <div className="journey-map-sticky">
            <JourneyMap
              stops={filteredStops}
              activeId={activeId}
              activeStop={activeStop}
              fitNonce={fitNonce}
              isFiltered={filter !== "all"}
              onSelect={setActiveId}
              onReset={handleReset}
            />
          </div>

          <div className="journey-timeline">
            <div className="journey-filters" role="group" aria-label="Filter journey by type">
              {journeyFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`filter-pill ${filter === item.id ? "is-active" : ""}`}
                  onClick={() => handleFilter(item.id)}
                  aria-pressed={filter === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="timeline" aria-live="polite">
              {filteredStops.map((stop, index) => (
                <TimelineStop
                  key={stop.id}
                  stop={stop}
                  active={activeId === stop.id}
                  onSelect={setActiveId}
                  index={index}
                />
              ))}
            </div>

            <div className="timeline-end">
              <span className="eyebrow">Next</span>
              <p>Finish the degree, late 2027. Then somewhere new, probably.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
