import type { CSSProperties } from "react";
import { Star } from "lucide-react";
import { alsoOnTheShelf, awards } from "../data/profile";
import { SectionHead } from "./SectionHead";

export function Awards() {
  return (
    <section className="section section--awards" id="awards">
      <div className="shell">
        <SectionHead
          number="03"
          eyebrow="Receipts"
          title="The short list."
          intro={
            <>
              Awards are a strange thing to put on a website, so here are only the ones that came
              with a certificate — and only the ones I&rsquo;d mention in person.
            </>
          }
        />

        <div className="award-ledger">
          {awards.map((award, index) => (
            <article
              className="award-row"
              key={`${award.year}-${award.title}`}
              data-reveal
              style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
            >
              <span className="award-row__year">{award.year}</span>
              <div className="award-row__main">
                <h3>{award.title}</h3>
                <p>{award.description}</p>
              </div>
              <div className="award-row__side">
                <Star size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{award.issuer}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="award-footnote" data-reveal>
          <span>Also on the shelf</span>
          {alsoOnTheShelf}
        </p>
      </div>
    </section>
  );
}
