const items = [
  "Quality Builds, since 2021",
  "BSc Business Information Technology",
  "Games in the making",
  "Singapore → Enschede",
  "Next stop: somewhere new",
];

function TickerRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ticker__row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span className="ticker__item" key={item}>
          {item}
          <i aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="ticker">
      <p className="sr-only">Currently: {items.join(". ")}.</p>
      <div className="ticker__track" aria-hidden="true">
        <TickerRow />
        <TickerRow hidden />
      </div>
    </div>
  );
}
