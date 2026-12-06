import { Crown, Snowflake, Star } from "lucide-react";

function WebsiteArt() {
  return (
    <div className="art art--website" aria-hidden="true">
      <div className="mock-window">
        <div className="mock-window__bar">
          <span />
          <span />
          <span />
          <em>module 04 — web project</em>
        </div>
        <div className="mock-window__body">
          <div className="mock-nav">
            <span className="mock-mark" />
            <span className="mock-link" />
            <span className="mock-link" />
            <span className="mock-link mock-link--short" />
          </div>
          <div className="mock-grid">
            <div className="mock-code">
              <span>
                <i>POST</i> /api/orders
              </span>
              <span>
                <i>GET</i> /api/products
              </span>
              <span>
                <b>200</b> 12ms
              </span>
              <span>
                <i>SQL</i> SELECT * FROM stock
              </span>
              <span className="mock-code__dim">→ rendering view…</span>
            </div>
            <div className="mock-panel">
              <span className="mock-chart" />
              <span />
              <span className="mock-panel__short" />
            </div>
          </div>
        </div>
      </div>
      <div className="art-stamp">
        <Star size={16} strokeWidth={1.6} />
        <span>
          Best project
          <small>UTwente · 2026</small>
        </span>
      </div>
    </div>
  );
}

function CodingArt() {
  return (
    <div className="art art--coding" aria-hidden="true">
      <div className="arena">
        <div className="arena__bot arena__bot--one">
          <Crown size={18} strokeWidth={1.6} />
          <span>AI_01</span>
          <small>python</small>
        </div>
        <span className="arena__vs">vs</span>
        <div className="arena__bot arena__bot--two">
          <span>AI_02</span>
          <small>python</small>
        </div>
      </div>
      <div className="arena__console">
        <span>&gt; round 01</span>
        <strong>WIN</strong>
        <span>local round</span>
      </div>
      <span className="art-caption">NUS · 2018</span>
    </div>
  );
}

function JamArt() {
  return (
    <div className="art art--jam" aria-hidden="true">
      <div className="jam-sky">
        <span className="jam-flake jam-flake--one">
          <Snowflake size={22} strokeWidth={1.4} />
        </span>
        <span className="jam-flake jam-flake--two">
          <Snowflake size={14} strokeWidth={1.4} />
        </span>
        <span className="jam-flake jam-flake--three">
          <Snowflake size={10} strokeWidth={1.4} />
        </span>
        <div className="jam-duel">
          <span className="jam-ball" />
          <em>1v1</em>
          <span className="jam-ball jam-ball--two" />
        </div>
        <span className="jam-label">GLOBAL GAME JAM / 2022</span>
      </div>
    </div>
  );
}

function PixelScene() {
  return (
    <div className="art art--games" aria-hidden="true">
      <svg viewBox="0 0 360 230" className="pixel-scene" shapeRendering="crispEdges">
        <rect width="360" height="230" fill="#14232b" />
        <g fill="#d9bc72" opacity="0.8">
          <rect x="42" y="38" width="3" height="3" />
          <rect x="88" y="66" width="2" height="2" />
          <rect x="318" y="32" width="2" height="2" />
          <rect x="268" y="88" width="3" height="3" />
          <rect x="26" y="92" width="2" height="2" />
          <rect x="204" y="36" width="2" height="2" />
          <rect x="148" y="86" width="2" height="2" />
        </g>
        <circle cx="292" cy="54" r="27" fill="#d9bc72" />
        <circle cx="292" cy="54" r="27" fill="none" stroke="#f3efe6" strokeOpacity="0.18" />
        <g fill="#c4a04a" opacity="0.55">
          <rect x="282" y="44" width="7" height="7" />
          <rect x="300" y="62" width="5" height="5" />
          <rect x="292" y="70" width="4" height="4" />
        </g>
        <path d="M0 150L42 110L60 128L94 88L130 132L160 112L190 146L222 120L260 152L300 118L332 146L360 128V230H0V150Z" fill="#28434a" />
        <path d="M0 176L38 146L70 166L108 132L146 174L180 148L220 180L262 150L300 184L336 158L360 174V230H0V176Z" fill="#1d343b" />
        <rect y="196" width="360" height="34" fill="#16272e" />
        <g>
          <path d="M176 196L203 164L230 196Z" fill="#d9bc72" />
          <path d="M194 196L203 181L212 196Z" fill="#b3543e" />
          <rect x="202" y="162" width="2" height="8" fill="#f3efe6" />
        </g>
        <g>
          <rect x="238" y="186" width="8" height="8" fill="#b3543e" />
          <rect x="246" y="178" width="6" height="8" fill="#d9bc72" />
          <rect x="252" y="170" width="4" height="8" fill="#b3543e" />
          <rect x="256" y="162" width="2" height="8" fill="#d9bc72" />
        </g>
        <g fill="#0c171d">
          <rect x="132" y="184" width="6" height="4" />
          <rect x="128" y="188" width="14" height="10" />
          <rect x="130" y="198" width="4" height="8" />
          <rect x="137" y="198" width="4" height="8" />
        </g>
        <g stroke="#0c171d" strokeWidth="1" opacity="0.35">
          <path d="M0 208H360M0 216H360M0 224H360" />
        </g>
      </svg>
      <span className="pixel-hud pixel-hud--tl">PROTOTYPE / 001</span>
      <span className="pixel-hud pixel-hud--br">WIP · no build yet</span>
    </div>
  );
}

export function ProjectArt({ kind }: { kind: "website" | "coding" | "jam" | "games" }) {
  switch (kind) {
    case "website":
      return <WebsiteArt />;
    case "coding":
      return <CodingArt />;
    case "jam":
      return <JamArt />;
    case "games":
      return <PixelScene />;
  }
}
