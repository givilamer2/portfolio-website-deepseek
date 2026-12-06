import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Mail, Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/profile";
import { useActiveSection, useScrollProgress } from "../hooks";
import { cvUrl } from "../lib/paths";

const sectionIds = [
  "top",
  ...navLinks
    .filter((link) => link.href.startsWith("#"))
    .map((link) => link.href.slice(1)),
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const progress = useScrollProgress();
  const cvLink = cvUrl;

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const main = document.getElementById("main");
    if (menuOpen) {
      main?.setAttribute("inert", "");
    } else {
      main?.removeAttribute("inert");
    }
    return () => {
      document.body.classList.remove("menu-open");
      main?.removeAttribute("inert");
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="nav">
        <div className="nav__inner shell">
          <a className="brand" href="#top" aria-label="Jiaqi Zhao — back to top">
            <span className="brand__mark" aria-hidden="true">
              JZ
            </span>
            <span className="brand__text">
              <span className="brand__name">Jiaqi Zhao</span>
              <span className="brand__sub">Portfolio / 2026</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              return (
                <a
                  key={link.href}
                  className={`nav__link ${active === id ? "is-active" : ""}`}
                  href={link.href}
                  aria-current={active === id ? "location" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="nav__actions">
            <a className="nav__cv" href={cvLink} target="_blank" rel="noreferrer">
              <Download size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>CV</span>
              <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              className="nav__toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div className="nav__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      <div
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!menuOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
      >
        <div className="mobile-menu__inner">
          <p className="eyebrow">Where to?</p>
          <nav aria-label="Mobile">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-menu__num">0{index + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu__footer">
            <a href={`mailto:${profile.email}`} tabIndex={menuOpen ? 0 : -1}>
              <Mail size={16} aria-hidden="true" /> {profile.email}
            </a>
            <a href={cvLink} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
              <Download size={16} aria-hidden="true" /> Download CV
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
