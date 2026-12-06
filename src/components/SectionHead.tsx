import type { ReactNode } from "react";

interface SectionHeadProps {
  number: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}

export function SectionHead({ number, eyebrow, title, intro }: SectionHeadProps) {
  return (
    <header className="section-head" data-reveal>
      <p className="section-head__number">{number}</p>
      <div className="section-head__title">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {intro ? <p className="section-head__intro">{intro}</p> : null}
    </header>
  );
}
