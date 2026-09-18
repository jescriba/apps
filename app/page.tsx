/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { AppIcon, PageShell } from "./components";
import { apps } from "./data";

export default function Home() {
  return (
    <PageShell>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">Independent Apple apps</p>
          <h1>Tools for making, learning, and living with music.</h1>
          <p className="hero-intro">
            Thoughtful apps that help musicians stay in time, understand harmony,
            shape new ideas, and keep every score close at hand.
          </p>
          <a className="text-link" href="#apps">
            Explore the collection <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-orbit" aria-label={`${apps.length} app icons`}>
          {apps.map((app, index) => (
            <Link
              className={`orbit-icon orbit-icon-${index + 1}`}
              href={`/${app.slug}`}
              key={app.slug}
              aria-label={app.name}
            >
              <AppIcon app={app} size="small" />
            </Link>
          ))}
          <div className="orbit-center" aria-hidden="true">
            <span>♪</span>
          </div>
        </div>
      </section>

      <section className="collection" id="apps">
        <div className="section-heading">
          <p className="eyebrow">The collection</p>
          <h2>Meet the apps.</h2>
        </div>

        <div className="app-grid">
          {apps.map((app, index) => (
            <article className={`app-card accent-${app.accent}`} key={app.slug}>
              <div className="card-heading">
                <AppIcon app={app} size="small" />
                <div>
                  <p className="card-number">0{index + 1}</p>
                  <p className="platform">{app.platform}</p>
                </div>
              </div>
              <div className="card-copy">
                <p className="eyebrow">{app.eyebrow}</p>
                <h3>{app.name}</h3>
                <p>{app.description}</p>
              </div>
              <div className={`card-art card-art-${app.slug}`}>
                <img src={`/apps/assets/${app.slug}/01.webp`} alt="" />
              </div>
              <div className="card-actions">
                <Link className="button button-secondary" href={`/${app.slug}`}>
                  Explore {app.shortName}
                </Link>
                {app.appStoreUrl ? (
                  <a className="mini-store-link" href={app.appStoreUrl} aria-label={`${app.name} on the App Store`}>
                    App Store ↗
                  </a>
                ) : (
                  <span className="mini-store-link">Coming soon</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-note">
        <p className="eyebrow">Made with care</p>
        <h2>Focused tools. No ads. Your work stays yours.</h2>
        <p>
          Each app is designed to get out of the way and keep you close to the
          music—from the first beat to the final page turn.
        </p>
      </section>
    </PageShell>
  );
}
