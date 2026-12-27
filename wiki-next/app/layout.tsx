import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Sans, Rokkitt } from "next/font/google";
import DonneesStructurees from "@/components/DonneesStructurees";
import GestionnaireTheme from "@/components/GestionnaireTheme";
import TraducteurPage from "@/components/TraducteurPage";
import { SCRIPT_THEME } from "@/lib/scriptTheme";
import { donneesSite, URL_SITE } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const rokkitt = Rokkitt({
  variable: "--font-rokkitt",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  // The base of the relative addresses of the metadata (canonical, share image).
  metadataBase: new URL(URL_SITE),
  title: "Age of Alloys",
  description: "Wiki du mod Minecraft Age of Alloys",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      // The script of the <head> may set data-theme before React takes over the page.
      suppressHydrationWarning
      className={`${barlowCondensed.variable} ${ibmPlexSans.variable} ${rokkitt.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_THEME }} />
      </head>
      <body className="min-h-full flex flex-col">
        <DonneesStructurees donnees={donneesSite} />
        {children}
        <GestionnaireTheme />
        <TraducteurPage />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
