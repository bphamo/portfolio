import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, JetBrains_Mono } from "next/font/google";
import AnalyticsConsent from "@/components/analytics-consent";
import { config } from "@/config";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  // The default is Arial at 135%, which overflows. System monospace fonts have
  // almost the same width.
  adjustFontFallback: false,
});

const sans = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  // Next has no metrics for this font, so it can't size a fallback to match.
  adjustFontFallback: false,
});

const title = `${config.name} Pham, full-stack engineer`;
const description = `Full-stack engineer in ${config.location}, building digital public services for government and healthcare.`;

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
  themeColor: "#0d0c0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-CA"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${mono.variable} ${sans.variable}`}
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
