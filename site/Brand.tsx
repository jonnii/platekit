import type { ReactNode } from "react";

type MastheadProps = {
  home: string;
  icon: string;
  workshop?: boolean;
  children: ReactNode;
};

export function Masthead({ home, icon, workshop, children }: MastheadProps) {
  return <header className={workshop ? "site-header workshop-header" : "site-header public-header"}>
    <div className="page-width">
      <a className="brand" href={home} aria-label={workshop ? "Platekit workshop home" : "Platekit home"}>
        <img src={icon} alt="" width="52" height="52" />Platekit
        {workshop && <span>Workshop</span>}
      </a>
      <nav aria-label={workshop ? "Workshop" : "Main"}>{children}</nav>
    </div>
  </header>;
}

export function PublicHeader({ release }: { release?: string }) {
  const root = release ? "" : "../../";
  return <Masthead home={root || "#"} icon={root + "favicon.svg"}>
    <a href={root + "#get-started"}>Documentation</a>
    <a href={root + "#states"}>All plates</a>
    <a href={release ?? "#"} aria-current={release ? undefined : "page"}>Release notes</a>
    <a href="https://github.com/jonnii/platekit">GitHub ↗</a>
  </Masthead>;
}
