import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Limelight } from "next/font/google";
import "./globals.css";
import { ReducedMotionProvider } from "@/components/ReducedMotionProvider";
import { profile } from "@/content/profile";

const limelight = Limelight({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-limelight",
  display: "swap"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Raef Hany | AI Product Engineer",
  description:
    "3D portfolio of Raef Hany: AI products, recommendation systems, data-enrichment APIs, and growth systems.",
  metadataBase: new URL("https://raef-hany.vercel.app"),
  openGraph: {
    title: "Raef Hany | AI Product Engineer",
    description: "AI products, growth systems, recommendation engines, and data-enrichment APIs.",
    url: "https://raef-hany.vercel.app",
    siteName: "Raef Hany Portfolio",
    images: [{ url: "/images/og-raef-portfolio.jpg", width: 1200, height: 630, alt: "Raef Hany portfolio" }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Raef Hany | AI Product Engineer",
    description: "AI products, growth systems, recommendation engines.",
    images: ["/images/og-raef-portfolio.jpg"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816"
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI Product Engineer & Growth Systems Builder",
  url: "https://raef-hany.vercel.app",
  sameAs: [profile.links.github, profile.links.linkedin],
  email: profile.email,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "Egypt" },
  knowsAbout: profile.schemaSkills
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${limelight.variable} ${jetbrains.variable}`}>
      <body className="bg-primary font-body text-white-100">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ReducedMotionProvider>{children}</ReducedMotionProvider>
      </body>
    </html>
  );
}
