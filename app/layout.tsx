import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Ashutosh Johri — Full Stack Engineer, Frontend Lead",
  description:
    "Ashutosh Johri — Senior Full Stack Developer & Frontend Lead. React, Next.js, TypeScript, Python. Building CodeHarbor, an agentic AI code migration platform.",
  metadataBase: new URL("https://ashuportfolio-kappa.vercel.app"),
  openGraph: {
    title: "Ashutosh Johri — Full Stack Engineer, Frontend Lead",
    description:
      "Senior Full Stack Developer & Frontend Lead. React, Next.js, TypeScript, Python.",
    type: "website",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ashutosh Johri",
  jobTitle: "Senior Full Stack Developer / Frontend Lead",
  worksFor: {
    "@type": "Organization",
    name: "EXL Service",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gwalior",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  knowsAbout: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "GraphQL",
    "Python",
    "FastAPI",
  ],
  url: "https://ashuportfolio-kappa.vercel.app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
