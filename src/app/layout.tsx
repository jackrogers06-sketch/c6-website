import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { getConfig } from "@/lib/config";
import { seo } from "@/content/copy";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

const config = getConfig();

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  applicationName: "C6",
  keywords: seo.keywords,
  authors: [{ name: "C6" }],
  category: "business",
  formatDetection: { telephone: false, email: false, address: false },
  ...(config.siteUrl ? { metadataBase: new URL(config.siteUrl), alternates: { canonical: "/" } } : {}),
  robots: config.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", siteName: "C6", title: seo.title, description: seo.description, locale: "en_GB", url: "/" },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

export const viewport: Viewport = { themeColor: "#15191E", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-black">
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
