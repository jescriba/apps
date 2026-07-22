/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon, AppSubnav, PageShell, StoreButton } from "../components";
import { apps, getApp } from "../data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) return {};
  return { title: app.name, description: app.description };
}

export default async function AppOverview({ params }: Props) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();

  return (
    <PageShell>
      <article className={`app-page accent-${app.accent}`}>
        <AppSubnav app={app} />
        <section className="app-hero">
          <div className="app-hero-copy">
            <AppIcon app={app} />
            <p className="eyebrow">{app.eyebrow}</p>
            <h1>{app.headline}</h1>
            <p className="hero-intro">{app.description}</p>
            <div className="app-meta">
              <StoreButton app={app} />
              <span>{app.platform}</span>
            </div>
          </div>
          <div className="app-hero-art">
            <img src={`/apps/assets/${app.slug}/01.webp`} alt={`${app.name} app experience`} />
          </div>
        </section>

        <section className="feature-section">
          <div className="section-heading">
            <p className="eyebrow">Built for the music</p>
            <h2>Everything you need, close at hand.</h2>
          </div>
          <ol className="feature-list">
            {app.features.map((feature, index) => (
              <li key={feature}>
                <span>0{index + 1}</span>
                <p>{feature}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="screenshot-section" aria-label={`${app.name} screenshots`}>
          {[1, 2, 3].map((number) => (
            <figure key={number}>
              <img src={`/apps/assets/${app.slug}/0${number}.webp`} alt={`${app.name} screenshot ${number}`} />
            </figure>
          ))}
        </section>

        <section className="help-callout">
          <div>
            <p className="eyebrow">Here when you need it</p>
            <h2>Questions about {app.name}?</h2>
          </div>
          <div className="help-actions">
            <Link className="button button-primary" href={`/${app.slug}/support`}>
              Visit support
            </Link>
            <Link className="text-link" href={`/${app.slug}/privacy`}>
              Read the privacy policy →
            </Link>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
