import { ArrowDown, Download, MapPin } from "lucide-react";
import { heroDetours, heroStats, profile } from "../data/profile";
import { cvUrl } from "../lib/paths";
import { RouteSketch } from "./RouteSketch";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid-lines" aria-hidden="true" />
      <div className="shell hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Enschede, NL
            <span className="hero__slash">/</span>
            Singapore
          </p>

          <h1 className="hero__name" aria-label={profile.name}>
            <span>Jiaqi</span>
            <span className="hero__name-indent">
              Zhao<span className="hero__dot">.</span>
            </span>
          </h1>

          <p className="hero__lede">{profile.lede}</p>

          <div className="hero__actions">
            <a className="button button--dark" href="#work">
              See the work
              <ArrowDown size={17} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a
              className="button button--outline"
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              download
            >
              <Download size={17} strokeWidth={1.8} aria-hidden="true" />
              Download CV
            </a>
          </div>
          <p className="hero__fineprint">Standardised CV · A4 · one page</p>

          <ul className="hero__meta" aria-label="At a glance">
            {heroStats.map((item) => (
              <li key={item.label}>
                <span className="hero__meta-label">{item.label}</span>
                <strong>{item.value}</strong>
                <em>{item.note}</em>
              </li>
            ))}
          </ul>
        </div>

        <aside className="hero-board" aria-label="A short travel log">
          <div className="hero-board__top">
            <span>Field notes</span>
            <span>01 — 26</span>
          </div>

          <div className="hero-board__route">
            <RouteSketch />
            <p className="hero-board__caption">
              From Singapore to Enschede.
              <br />
              Via a few detours.
            </p>
          </div>

          <div className="hero-board__log">
            {heroDetours.map((item) => (
              <div className="hero-board__row" key={item.year}>
                <span>{item.year}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="hero-board__now">
            <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
            <p>
              <span>Currently</span>
              Third-year BIT, University of Twente
            </p>
            <strong>GPA 8.0</strong>
          </div>

          <div className="hero-board__stamp" aria-hidden="true">
            <span>SIN → ENS</span>
            <span>2021 — now</span>
            <span>JZ</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
