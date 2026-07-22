import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppIcon, AppSubnav, BackToApp, PageShell } from "../../components";
import { apps, getApp, lastUpdated, supportEmail } from "../../data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) return {};
  return { title: `${app.name} Privacy Policy`, description: `Privacy policy for ${app.name}.` };
}

export default async function PrivacyPage({ params }: Props) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();

  return (
    <PageShell>
      <article className={`document-page accent-${app.accent}`}>
        <AppSubnav app={app} />
        <BackToApp app={app} />
        <header className="document-header">
          <AppIcon app={app} size="small" />
          <p className="eyebrow">{app.name}</p>
          <h1>Privacy Policy</h1>
          <p>Last updated {lastUpdated}</p>
        </header>

        <div className="privacy-summary">
          <span aria-hidden="true">✓</span>
          <p>
            <strong>The short version:</strong> {app.name} is built to respect your privacy.
            It has no ads and does not sell your data.
          </p>
        </div>

        <section className="policy-sections">
          {app.privacy.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </div>
          ))}
          <div>
            <h2>Children’s privacy</h2>
            <p>
              {app.name} does not knowingly collect personal information from children or
              from any other users.
            </p>
          </div>
          <div>
            <h2>Changes to this policy</h2>
            <p>
              This policy may be updated when the app’s features or privacy practices change.
              The date at the top of this page will identify the latest revision.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <p>
              Questions about this privacy policy can be sent through{" "}
              <a href={`mailto:${supportEmail}`}>email support</a>.
            </p>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
