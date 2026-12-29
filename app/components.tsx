import type { ReactNode } from "react";
import { BLOG_PUBLIC } from "./blog/publish";
import { SiteLink } from "./SiteLink";
import { trustBrands } from "./brand";

export const AUDIT_URL =
  "https://calendly.com/ben_killen/growth_strategy";

export function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

export function Wordmark() {
  return (
    <SiteLink className="wordmark" href="/" aria-label="Growth Labs home">
      <Mark />
      <span>GROWTH LABS_</span>
    </SiteLink>
  );
}

function MainNavLinks() {
  return (
    <>
      <SiteLink href="/work/mtp-health">Work</SiteLink>
      <SiteLink href="/services">Services</SiteLink>
      <SiteLink href="/partners">Partners</SiteLink>
      <SiteLink href="/solutions">Solutions</SiteLink>
      <SiteLink href="/about">About</SiteLink>
      {BLOG_PUBLIC ? <SiteLink href="/blog">Writing</SiteLink> : null}
    </>
  );
}

export function SiteHeader({
  conversion = false,
  homeOnly = false,
  nav,
}: {
  conversion?: boolean;
  homeOnly?: boolean;
  nav?: ReactNode;
}) {
  const variant = nav
    ? " site-header-home-only"
    : conversion
    ? " site-header-conversion"
    : homeOnly
      ? " site-header-home-only"
      : " site-header-full";

  return (
    <header className={`site-header${variant}`}>
      <Wordmark />
      {nav ? (
        <nav className="site-nav" aria-label="Main navigation">
          {nav}
        </nav>
      ) : homeOnly ? (
        <nav className="site-nav" aria-label="Main navigation">
          <SiteLink href="/">Home</SiteLink>
        </nav>
      ) : conversion ? null : (
        <>
          <nav className="site-nav" aria-label="Main navigation">
            <MainNavLinks />
          </nav>
          {/* Compact disclosure menu for viewports where the inline nav is hidden. */}
          <details className="site-menu">
            <summary aria-label="Open navigation menu">
              <span className="site-menu-icon" aria-hidden="true">
                <i />
                <i />
              </span>
            </summary>
            <nav className="site-menu-panel" aria-label="Main navigation">
              <MainNavLinks />
            </nav>
          </details>
        </>
      )}
      <a className="button button-small" href={AUDIT_URL} target="_blank" rel="noreferrer">
        <span>Get a growth strategy</span>
      </a>
    </header>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="status-dot" />
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  copy,
}: {
  number: string;
  eyebrow: string;
  title: ReactNode;
  copy?: string;
}) {
  return (
    <header className="section-heading">
      <div className="section-index">_{number}</div>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
        {copy ? <p>{copy}</p> : null}
      </div>
    </header>
  );
}

export function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function MarkButton({
  leading = "Book a",
  trailing = "strategy session",
  className = "",
}: {
  leading?: string;
  trailing?: string;
  className?: string;
}) {
  return (
    <a
      className={`button button-mark ${className}`.trim()}
      href={AUDIT_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={`${leading} ${trailing}`}
    >
      <span>{leading}</span>
      <span className="button-mark-orb" aria-hidden="true">
        <Mark />
      </span>
      <span>{trailing}</span>
    </a>
  );
}

export function AuditButton({
  children = "Book your 30-minute audit",
  className = "",
  arrow = true,
}: {
  children?: ReactNode;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <a
      className={`button ${className}`.trim()}
      href={AUDIT_URL}
      target="_blank"
      rel="noreferrer"
    >
      <span>{children}</span>
      {arrow ? <Arrow /> : null}
    </a>
  );
}

export function PageHero({
  eyebrow,
  title,
  copy,
  action,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  action: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="page-hero grid-bg">
      <div className="page-hero-main">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p className="page-hero-copy">{copy}</p>
        <div className="button-row">{action}</div>
      </div>
      {aside ? <aside className="page-hero-aside">{aside}</aside> : null}
    </section>
  );
}

export function Footer({
  conversion = false,
  homeOnly = false,
}: {
  conversion?: boolean;
  homeOnly?: boolean;
}) {
  return (
    <footer className={`footer${conversion ? " footer-conversion" : ""}`}>
      <div>
        <Wordmark />
        <p>Engineering revenue systems from first principles.</p>
      </div>
      <nav aria-label="Footer navigation">
        {homeOnly ? (
          <SiteLink href="/">Home</SiteLink>
        ) : (
          <>
            <SiteLink href="/work/mtp-health">Case Studies</SiteLink>
            {conversion ? null : (
              <>
                <SiteLink href="/services">Services</SiteLink>
                <SiteLink href="/partners">Partners</SiteLink>
                <SiteLink href="/solutions">Solutions</SiteLink>
                <SiteLink href="/about">About</SiteLink>
                <SiteLink href="/roadmap">Scaling roadmap</SiteLink>
                <SiteLink href="/landing">Operator landing</SiteLink>
                <SiteLink href="/audit">AI Leverage Audit</SiteLink>
                {BLOG_PUBLIC ? <SiteLink href="/blog">Writing</SiteLink> : null}
              </>
            )}
          </>
        )}
      </nav>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} Growth Labs</span>
        <span>Growth focused marketing</span>
      </div>
    </footer>
  );
}

export function TrustBar({
  caption,
  children,
}: {
  caption: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="trust-bar" aria-label="Brands Ben has worked with">
      <p>{caption}</p>
      <div className="trust-marquee">
        <div className="trust-track">
          {[0, 1].map((group) => (
            <div
              className="trust-group"
              aria-hidden={group === 1}
              key={group}
            >
              {trustBrands.map((brand) => (
                <img
                  src={brand.src}
                  alt={group === 0 ? brand.name : ""}
                  key={`${group}-${brand.name}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      {children}
    </section>
  );
}

export function SiteFrame({
  children,
  conversion = false,
  homeOnly = false,
  className,
  nav,
}: {
  children: ReactNode;
  conversion?: boolean;
  homeOnly?: boolean;
  className?: string;
  nav?: ReactNode;
}) {
  return (
    <>
      <SiteHeader conversion={conversion} homeOnly={homeOnly} nav={nav} />
      <main className={className}>{children}</main>
      <Footer conversion={conversion} homeOnly={homeOnly} />
    </>
  );
}
