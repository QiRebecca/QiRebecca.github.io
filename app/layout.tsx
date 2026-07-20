import type { Metadata } from "next";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://qirebecca.github.io"),
  title: {
    default: "Qi Zhang | Foundation-Model Agents and AI for Scientific Discovery",
    template: "%s | Qi Zhang",
  },
  description:
    "Qi Zhang is an Oxford-trained researcher working on foundation-model agents, adaptive multi-agent systems, reliable agent execution, and AI for scientific discovery.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://qirebecca.github.io",
    title: "Qi Zhang | Foundation-Model Agents and AI for Scientific Discovery",
    description:
      "Research in agent learning, adaptive multi-agent systems, reliable execution, and AI for scientific discovery.",
    siteName: "Qi Zhang",
    locale: "en_GB",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Qi Zhang — Foundation-Model Agents, Multi-Agent Systems, Post-Training, and AI for Scientific Discovery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qi Zhang | Foundation-Model Agents and AI for Scientific Discovery",
    description:
      "Research in agent learning, adaptive multi-agent systems, reliable execution, and AI for scientific discovery.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Qi Zhang",
  url: "https://qirebecca.github.io",
  email: "mailto:qi.zhang.agi@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Oxford",
  },
  sameAs: ["https://github.com/QiRebecca"],
  knowsAbout: [
    "Foundation-model agents",
    "Agent learning and post-training",
    "Adaptive multi-agent systems",
    "Collaborative tool creation",
    "Reliable tool use",
    "AI for bioscience and scientific discovery",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
