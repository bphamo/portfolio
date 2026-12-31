import type { Metadata, Viewport } from "next";
import { Radio_Canada, Radio_Canada_Big } from "next/font/google";
import AnalyticsConsent from "@/components/analytics-consent";
import { config } from "@/config";
import { themeScript } from "@/lib/theme";
import "./globals.css";

// Drawn for Canada's public broadcaster, which suits work for its public service.
const big = Radio_Canada_Big({ subsets: ["latin"], weight: "700", variable: "--font-big" });
const text = Radio_Canada({ subsets: ["latin"], variable: "--font-text" });

const title = `${config.name} Pham, ${config.jobTitle.toLowerCase()}`;
const description = `${config.jobTitle} in ${config.location}, proposing, designing and delivering modernization, cloud APIs and AI agents for public services and healthcare.`;

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: title, template: `%s | ${config.name} Pham` },
  description,
  openGraph: {
    type: "website",
    // Resolves to the address of each page.
    url: "./",
    siteName: `${config.name} Pham`,
    locale: "en_CA",
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffe45c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-CA"
      data-theme="canary"
      data-scroll-behavior="smooth"
      className={`${big.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
