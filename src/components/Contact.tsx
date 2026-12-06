import { ArrowUpRight, Check, Copy, Download, Mail, MapPin } from "lucide-react";
import { navLinks, profile } from "../data/profile";
import { useCopyToClipboard } from "../hooks";
import { cvUrl } from "../lib/paths";

export function Contact() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <section className="contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <svg className="contact__route" viewBox="0 0 1200 500" fill="none" aria-hidden="true">
        <path
          d="M-40 420C170 370 240 180 460 245C690 312 760 90 1040 120C1130 130 1180 92 1240 48"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
        <circle cx="460" cy="245" r="5" fill="currentColor" />
        <circle cx="1040" cy="120" r="5" fill="currentColor" />
      </svg>

      <div className="shell contact__inner">
        <div className="contact__head" data-reveal>
          <p className="eyebrow eyebrow--gold">05 / Contact</p>
          <h2>
            Say hello.
            <br />
            <em>No pitch required.</em>
          </h2>
        </div>

        <div className="contact__body" data-reveal>
          <p className="contact__lede">
            I&rsquo;m always up for a conversation about ecommerce operations, backend work, game
            design, or a good hike. Email is best.
          </p>

          <a className="contact__email" href={`mailto:${profile.email}`}>
            <span>{profile.email}</span>
            <ArrowUpRight size={30} strokeWidth={1.4} aria-hidden="true" />
          </a>

          <div className="contact__actions">
            <a className="button button--cream" href={`mailto:${profile.email}`}>
              <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
              Email me
            </a>
            <button className="button button--ghost" type="button" onClick={() => copy(profile.email)}>
              {copied ? (
                <Check size={17} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Copy size={17} strokeWidth={1.8} aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy email"}
            </button>
            <a
              className="button button--ghost"
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              download
            >
              <Download size={17} strokeWidth={1.8} aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div className="contact__meta">
            <span>
              <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
              {profile.location} · CET
            </span>
            <span>PDF · A4 · one page · updated {profile.siteUpdated}</span>
          </div>
        </div>

        <footer className="footer">
          <div className="footer__top">
            <a className="footer__brand" href="#top">
              <span className="brand__mark" aria-hidden="true">
                JZ
              </span>
              <span>
                Jiaqi Zhao
                <small>Builder, student, shopkeeper.</small>
              </span>
            </a>

            <nav className="footer__nav" aria-label="Footer">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>

            <a className="footer__top-link" href="#top">
              Back to top <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <div className="footer__bottom">
            <p>© {new Date().getFullYear()} Jiaqi Zhao. Built with React, Vite and Leaflet.</p>
            <p>No cookies, no tracking, no newsletter. Just a website.</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
