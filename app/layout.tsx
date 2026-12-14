import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Icon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} | Software, Data & Digital Transformation in Rwanda`,
    template: `%s | ${company.name}`,
  },
  description:
    "SOLVE TECHNOLOGIES LTD is a Kigali-based technology company delivering custom software development, data processing, IT infrastructure, systems design, web development and technology research.",
  applicationName: company.name,
  keywords: [
    "software development Rwanda",
    "Kigali software company",
    "data processing",
    "IT infrastructure",
    "web development Kigali",
    "digital transformation",
    "systems integration",
    "Solve Technologies",
  ],
  openGraph: {
    type: "website",
    siteName: company.name,
    title: company.name,
    description: company.slogan,
    images: [{ url: "/logo.png", width: 1400, height: 412, alt: company.name }],
    locale: "en_RW",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2350",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-navy-900 focus:shadow-lg"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <a
          href={company.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#0f7a6c] text-white shadow-lg transition-colors hover:bg-[#0b5f54] sm:right-6 sm:bottom-6"
        >
          <Icon name="whatsapp" className="h-7 w-7" />
        </a>
      </body>
    </html>
  );
}
