import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteNetwork } from "@/components/site-network";
import { profile, links, SITE_URL } from "@/content/site";
import "./globals.css";

// Archivo, not Inter: Inter is one of the handful of faces every AI-generated
// UI defaults to, which is exactly what read as generic here. Archivo carries
// the same range (headline through body) with real grotesque character.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-jet",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Founding engineer who built a geospatial platform from scratch and scaled it to multiple enterprise clients. AI systems, distributed backends, and the cloud infrastructure under them.",
  keywords: [
    "Senior Full-Stack AI Engineer",
    "AI engineer for hire",
    "LangChain",
    "LangGraph",
    "RAG",
    "distributed systems",
    "Terraform",
    "Kubernetes",
    "Django",
    "freelance AI engineer",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: profile.name,
    title: `${profile.name} | ${profile.role}`,
    description: profile.pitch,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description: profile.pitch,
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  url: SITE_URL,
  image: `${SITE_URL}${profile.headshot}`,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  sameAs: [links.github, links.linkedin, links.toptal].filter(Boolean),
  worksFor: { "@type": "Organization", name: "Aereo" },
  knowsAbout: [
    "Artificial Intelligence",
    "Large Language Models",
    "Distributed Systems",
    "Cloud Infrastructure",
    "Geospatial Analytics",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrainsMono.variable}`}>
      <body className="root-layout font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <SiteNetwork />
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
