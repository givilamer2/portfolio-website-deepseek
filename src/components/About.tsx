import type { CSSProperties } from "react";
import { CookingPot, Gamepad2, Leaf, Rocket } from "lucide-react";
import { interests, languages, skills } from "../data/profile";
import { SectionHead } from "./SectionHead";

function InterestIcon({ icon }: { icon: string }) {
  const props = { size: 20, strokeWidth: 1.6, "aria-hidden": true } as const;
  switch (icon) {
    case "gamepad":
      return <Gamepad2 {...props} />;
    case "rocket":
      return <Rocket {...props} />;
    case "leaf":
      return <Leaf {...props} />;
    case "pot":
      return <CookingPot {...props} />;
    default:
      return null;
  }
}

export function About() {
  return (
    <section className="section section--about" id="about">
      <div className="shell">
        <SectionHead
          number="04"
          eyebrow="Off the clock"
          title="The part that isn&rsquo;t on the CV."
          intro={
            <>
              The shorter version: I like systems, small businesses, tactical games, space, nature
              and a kitchen that keeps growing.
            </>
          }
        />

        <div className="about-grid">
          <aside className="about-aside">
            <blockquote data-reveal>
              &ldquo;I like the unglamorous part: sourcing the supplier, fixing the query, getting
              the last ten percent right.&rdquo;
            </blockquote>

            <div className="now-card" data-reveal>
              <p className="eyebrow">Currently</p>
              <ul>
                <li>
                  <span>Studying</span>
                  Third-year BIT · GPA 8.0
                </li>
                <li>
                  <span>Running</span>
                  Quality Builds, from a distance
                </li>
                <li>
                  <span>Making</span>
                  Small game prototypes
                </li>
                <li>
                  <span>Based</span>
                  Enschede, Netherlands
                </li>
              </ul>
            </div>
          </aside>

          <div className="about-main">
            <div className="bio" data-reveal>
              <p className="bio__lede">
                I&rsquo;m Jiaqi, a Singaporean in the Netherlands. I came to Twente in 2024 after a
                year at SUTD and two gap years spent travelling with university programmes and on
                my own.
              </p>
              <p>
                Most of what I know came from doing it: sourcing stock, fixing a broken listing, or
                learning why the database fell over. The shop taught me operations and negotiation;
                the degree is teaching me why the systems behind them work.
              </p>
              <p>
                These days I&rsquo;m finishing my BSc, keeping Quality Builds running from a
                distance, and learning enough game development to make something I&rsquo;d actually
                play.
              </p>
            </div>

            <div className="interest-grid">
              {interests.map((interest, index) => (
                <article
                  className="interest-card"
                  key={interest.title}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
                >
                  <span className="interest-card__icon">
                    <InterestIcon icon={interest.icon} />
                  </span>
                  <h3>{interest.title}</h3>
                  <p>{interest.body}</p>
                </article>
              ))}
            </div>

            <div className="toolbox" data-reveal>
              <div className="toolbox__head">
                <p className="eyebrow">The toolbox</p>
                <span>What I actually use</span>
              </div>
              {skills.map((group) => (
                <div className="toolbox__row" key={group.label}>
                  <h3>{group.label}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="languages" data-reveal>
              <p className="eyebrow">Languages</p>
              <div className="languages__list">
                {languages.map((language) => (
                  <span className="language" key={language.name}>
                    <strong>{language.name}</strong>
                    <em>{language.level}</em>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
