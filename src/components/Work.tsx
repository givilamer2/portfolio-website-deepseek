import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/profile";
import { asset } from "../lib/paths";
import { ProjectArt } from "./ProjectArt";
import { SectionHead } from "./SectionHead";

function QualityBuildsCard() {
  return (
    <article className="quality-card" data-reveal>
      <div className="quality-card__copy">
        <p className="eyebrow eyebrow--gold">Ecommerce · Since 2021</p>
        <h3>Quality Builds</h3>
        <p className="quality-card__desc">
          A one-person Shopee store selling mechanical keyboards and peripherals in Singapore. I
          handle sourcing, pricing, listings, customer service and the books; a 3PL handles the
          parcels. It pays my tuition in the Netherlands.
        </p>

        <ul className="quality-card__stats" aria-label="Quality Builds at a glance">
          <li>
            <strong>3k+</strong>
            <span>sold on the flagship listing</span>
          </li>
          <li>
            <strong>4.9★</strong>
            <span>average product rating</span>
          </li>
          <li>
            <strong>2</strong>
            <span>brands as official dealer</span>
          </li>
        </ul>

        <ul className="tags tags--light" aria-label="Skills used">
          <li>Ecommerce</li>
          <li>Operations</li>
          <li>Sourcing</li>
          <li>Graphic design</li>
        </ul>

        <div className="quality-card__foot">
          <span className="status-dot status-dot--light" aria-hidden="true" />
          Live on Shopee Singapore · fulfilled by a 3PL
        </div>
      </div>

      <div className="quality-card__visual" aria-label="Quality Builds storefront screenshots">
        <figure className="shot shot--back">
          <div className="shot__bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <em>shopee.sg / quality builds</em>
          </div>
          <img
            src={asset("images/qualitybuilds-shopee.webp")}
            alt="Quality Builds product listings for Keychron keyboards and accessories on Shopee Singapore."
            width={1260}
            height={658}
            loading="lazy"
          />
        </figure>

        <figure className="shot shot--front">
          <div className="shot__bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <em>akko / keychron — listings</em>
          </div>
          <img
            src={asset("images/qualitybuilds-akko.webp")}
            alt="Quality Builds listings for Akko keyboards, keycaps and switches on Shopee Singapore."
            width={1600}
            height={988}
            loading="lazy"
          />
        </figure>

        <span className="quality-card__badge" aria-hidden="true">
          <strong>5 years</strong>
          <span>still running</span>
        </span>
      </div>
    </article>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <article
      className={`project-card project-card--${project.art}`}
      data-reveal
      style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
      aria-labelledby={`project-${project.id}`}
    >
      <div className="project-card__art">
        <ProjectArt kind={project.art as "website" | "coding" | "jam" | "games"} />
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.eyebrow}</span>
          {project.badge ? <span className="badge">{project.badge}</span> : null}
        </div>
        <h3 id={`project-${project.id}`}>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Skills used">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Work() {
  const featured = projects[0];
  const rest = projects.slice(1);
  const main = rest.slice(0, 2);
  const compact = rest.slice(2);

  return (
    <section className="section section--work" id="work">
      <div className="shell">
        <SectionHead
          number="01"
          eyebrow="Selected work"
          title={
            <>
              Things I&rsquo;ve made,
              <br />
              sold, or shipped.
            </>
          }
          intro={
            <>
              A small store, a university project, and a few things built for the fun of it. No
              unicorns.
            </>
          }
        />

        {featured ? <QualityBuildsCard /> : null}

        <div className="project-grid project-grid--main">
          {main.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="project-grid project-grid--compact">
          {compact.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + 2} />
          ))}
        </div>

        <div className="work-footnote" data-reveal>
          <p>
            The store is the day job. The rest is what happens when I have a free weekend and an
            idea that won&rsquo;t leave me alone.
          </p>
          <a href="#journey">
            See where all this happened
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
