import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jescriba.github.io/apps"),
  title: { default: "Joshua Escriba — Apps for Musicians", template: "%s — Joshua Escriba" },
  description:
    "Independent Apple apps for making, learning, and living with music.",
  icons: { icon: "/apps/favicon.png", shortcut: "/apps/favicon.png" },
  openGraph: {
    title: "Joshua Escriba — Apps for Musicians",
    description: "Independent Apple apps for making, learning, and living with music.",
    type: "website",
    images: [
      {
        url: "/apps/og.png",
        width: 1536,
        height: 1024,
        alt: "Apps for musicians by Joshua Escriba",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Joshua Escriba — Apps for Musicians",
    description: "Independent Apple apps for making, learning, and living with music.",
    images: ["/apps/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
