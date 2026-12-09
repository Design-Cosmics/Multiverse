import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { categories, categoryCode } from "@/lib/services";
import { Header, type NavCategory } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";
import { JsonLd } from "@/components/ui/JsonLd";
import { SmsSignup } from "@/components/marketing/SmsSignup";
import { LaunchOrb } from "@/components/marketing/LaunchOrb";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400", style: ["italic", "normal"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — AI, Software & Digital Growth Partner`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description, url: site.url },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0b0506" };

const navCategories: NavCategory[] = categories.map((c) => ({
  slug: c.slug,
  code: categoryCode(c.slug),
  name: c.name,
  tagline: c.tagline,
  services: c.services.map((s) => ({ slug: s.slug, name: s.name })),
}));

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Mark JS as available before paint so scroll-reveal elements start hidden without a flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen bg-ink text-white">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-red focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header categories={navCategories} />
        <main id="main">{children}</main>
        <Footer />
        <ScrollAnimations />
        <LaunchOrb />
        <SmsSignup />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.legalName,
            url: site.url,
            email: site.email,
            description: site.description,
            sameAs: site.social.map((s) => s.href),
          }}
        />
      </body>
    </html>
  );
}
