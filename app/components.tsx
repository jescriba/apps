/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";
import type { AppInfo } from "./data";
import { supportEmail } from "./data";

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span className="brand-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>Apps for Musicians</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#apps">Apps</Link>
        <a href={`mailto:${supportEmail}`}>Contact</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <span className="footer-title">Independent apps for musicians.</span>
        <span>Thoughtful tools for making, learning, and living with music.</span>
      </div>
      <div className="footer-links">
        <Link href="/#apps">All apps</Link>
        <a href={`mailto:${supportEmail}`}>Contact</a>
        <a href="https://github.com/jescriba">GitHub</a>
      </div>
    </footer>
  );
}

export function AppIcon({ app, size = "large" }: { app: AppInfo; size?: "small" | "large" }) {
  return (
    <img
      className={`app-icon app-icon-${size}`}
      src={`/apps/assets/${app.slug}/icon.webp`}
      alt={`${app.name} app icon`}
      width={size === "large" ? 136 : 72}
      height={size === "large" ? 136 : 72}
    />
  );
}

export function StoreButton({ app }: { app: AppInfo }) {
  if (!app.appStoreUrl) {
    return <span className="button button-muted">Coming soon</span>;
  }

  return (
    <a className="button button-primary" href={app.appStoreUrl}>
      View on the App Store <span aria-hidden="true">↗</span>
    </a>
  );
}

export function AppSubnav({ app }: { app: AppInfo }) {
  return (
    <nav className="app-subnav" aria-label={`${app.name} pages`}>
      <Link href={`/${app.slug}`}>Overview</Link>
      <Link href={`/${app.slug}/support`}>Support</Link>
      <Link href={`/${app.slug}/privacy`}>Privacy</Link>
    </nav>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export function BackToApp({ app }: { app: AppInfo }) {
  return (
    <Link className="back-link" href={`/${app.slug}`}>
      <span aria-hidden="true">←</span> Back to {app.name}
    </Link>
  );
}
