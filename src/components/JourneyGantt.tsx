import { BookOpen, Briefcase, Plane, Sparkles } from "lucide-react";
import { ganttLanes } from "../data/profile";

const START_YEAR = 2016;
const TOTAL_YEARS = 12; // 2016 — 2027, plotted across to 2028
const NOW = 2026 + 11 / 12;

const years = Array.from({ length: TOTAL_YEARS }, (_, index) => START_YEAR + index);

const position = (year: number) => ((year - START_YEAR) / TOTAL_YEARS) * 100;
const width = (start: number, end: number) => ((end - start) / TOTAL_YEARS) * 100;

function LaneIcon({ icon }: { icon: "book" | "briefcase" | "spark" | "plane" }) {
  const props = { size: 15, strokeWidth: 1.7, "aria-hidden": true } as const;
  switch (icon) {
    case "book":
      return <BookOpen {...props} />;
    case "briefcase":
      return <Briefcase {...props} />;
    case "spark":
      return <Sparkles {...props} />;
    case "plane":
      return <Plane {...props} />;
  }
}

export function JourneyGantt({
  activeId,
  onSelect,
}: {
  activeId: string | null;
  onSelect: (stopId: string) => void;
}) {
  return (
    <div className="gantt-card" data-reveal>
      <div className="gantt-card__head">
        <div>
          <p className="eyebrow">A compressed version</p>
          <h3>The journey, in four lanes.</h3>
        </div>
        <p>
          Bars are phases. Dots are moments. The map below has the actual stories — click a dot to
          open one.
        </p>
      </div>

      <div className="gantt-scroll">
        <div className="gantt-inner">
          <div className="gantt-years" aria-hidden="true">
            <span />
            {years.map((year) => (
              <span key={year}>{year}</span>
            ))}
          </div>

          {ganttLanes.map((lane) => (
            <div className="gantt-lane" key={lane.id}>
              <div className="gantt-lane__label">
                <LaneIcon icon={lane.icon} />
                <span>{lane.label}</span>
              </div>
              <div className="gantt-lane__track">
                <span
                  className="gantt-now"
                  style={{ left: `${position(NOW)}%` }}
                  aria-hidden="true"
                />

                {lane.bars.map((bar) => (
                  <div
                    className={`gantt-bar gantt-bar--${bar.tone} ${
                      bar.expected ? "is-expected" : ""
                    } ${bar.ongoing ? "is-ongoing" : ""}`}
                    key={bar.label}
                    style={{
                      left: `${position(bar.start)}%`,
                      width: `${width(bar.start, bar.end)}%`,
                    }}
                    title={`${bar.label}: ${Math.floor(bar.start)} — ${
                      bar.ongoing ? "now" : Math.ceil(bar.end)
                    }`}
                  >
                    <span>{bar.label}</span>
                  </div>
                ))}

                {lane.dots.map((dot) => (
                  <button
                    key={dot.label}
                    type="button"
                    className={`gantt-dot gantt-dot--${dot.tone} ${
                      activeId === dot.stopId ? "is-active" : ""
                    }`}
                    style={{ left: `${position(dot.year)}%` }}
                    onClick={() => onSelect(dot.stopId)}
                    aria-label={`Show ${dot.label} (${Math.floor(dot.year)}) on the map`}
                  >
                    <span className="gantt-dot__tip">
                      {dot.label} · {Math.floor(dot.year)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="gantt-swipe">
        Swipe the chart to see all years <span aria-hidden="true">→</span>
      </p>

      <div className="gantt-legend">
        <span>
          <i className="legend-line legend-line--blue" /> study
        </span>
        <span>
          <i className="legend-line legend-line--gold" /> work / awards
        </span>
        <span>
          <i className="legend-line legend-line--clay" /> travel / projects
        </span>
        <span>
          <i className="legend-line legend-line--now" /> now
        </span>
        <span className="gantt-legend__note">Dashed end = expected</span>
      </div>
    </div>
  );
}
