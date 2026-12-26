import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Sans, Rokkitt } from "next/font/google";
import TraducteurPage from "@/components/TraducteurPage";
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
  title: "Age of Alloys",
  description: "Wiki du mod Minecraft Age of Alloys",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${barlowCondensed.variable} ${ibmPlexSans.variable} ${rokkitt.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <TraducteurPage />
      </body>
    </html>
  );
}
