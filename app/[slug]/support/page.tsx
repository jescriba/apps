import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppIcon, AppSubnav, BackToApp, PageShell } from "../../components";
import { apps, getApp, supportEmail } from "../../data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) return {};
  return { title: `${app.name} Support`, description: `Help and support for ${app.name}.` };
}

export default async function SupportPage({ params }: Props) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();

  const emailSubject = encodeURIComponent(`${app.name} Support`);

  return (
    <PageShell>
      <article className={`document-page accent-${app.accent}`}>
        <AppSubnav app={app} />
        <BackToApp app={app} />
        <header className="document-header">
          <AppIcon app={app} size="small" />
          <p className="eyebrow">{app.name}</p>
          <h1>Support</h1>
          <p>Quick answers and a direct line when you need more help.</p>
        </header>

        <section className="faq-list">
          {app.faq.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <section className="contact-card">
          <div>
            <p className="eyebrow">Still need a hand?</p>
            <h2>Send an email.</h2>
            <p>
              Include the app version, your device model, and what you were doing
              when the problem occurred. Please do not include sensitive personal information.
            </p>
          </div>
          <a className="button button-primary" href={`mailto:${supportEmail}?subject=${emailSubject}`}>
            Contact support
          </a>
        </section>
      </article>
    </PageShell>
  );
}
