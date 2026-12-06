export function RouteSketch() {
  return (
    <div className="route-sketch" aria-hidden="true">
      <svg className="route-sketch__svg" viewBox="0 0 460 280" fill="none">
        <circle cx="372" cy="58" r="45" fill="#c4a04a" opacity="0.92" />
        <circle cx="372" cy="58" r="54" stroke="#17222a" strokeOpacity="0.12" />
        <path
          d="M58 226C124 218 128 150 198 154C268 158 310 222 404 68"
          stroke="#17222a"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="2 9"
          className="route-sketch__path"
        />
        <circle cx="58" cy="226" r="5" fill="#17222a" />
        <circle cx="58" cy="226" r="12" stroke="#17222a" strokeOpacity="0.25" />
        <circle cx="404" cy="68" r="5" fill="#17222a" />
        <circle cx="404" cy="68" r="12" stroke="#17222a" strokeOpacity="0.25" />
        <path
          d="M274 172L302 158L290 184L284 177L274 172Z"
          fill="#f3efe6"
          stroke="#17222a"
          strokeWidth="1.3"
          strokeLinejoin="round"
          transform="rotate(-8 288 170)"
        />
        <path d="M178 154L184 160M184 154L178 160" stroke="#b3543e" strokeWidth="1.4" />
        <path d="M330 124L336 130M336 124L330 130" stroke="#17222a" strokeOpacity="0.4" />
        <path d="M114 186L120 192M120 186L114 192" stroke="#17222a" strokeOpacity="0.3" />
        <path d="M76 48H104M90 34V62" stroke="#17222a" strokeOpacity="0.22" />
      </svg>
      <span className="route-sketch__label route-sketch__label--sin">
        SIN
        <small>1.35° N</small>
      </span>
      <span className="route-sketch__label route-sketch__label--ens">
        ENS
        <small>52.22° N</small>
      </span>
      <span className="route-sketch__tag route-sketch__tag--one">TH · 21</span>
      <span className="route-sketch__tag route-sketch__tag--two">EU · 24</span>
    </div>
  );
}
