import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { indexable, siteUrl } from "@/content/site";
import { Analytics } from "@/components/analytics";
import { ScrollBlur } from "@/components/scroll-blur";
import { PreferencesProvider, themeScript } from "@/components/preferences";

const geist = localFont({ src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", variable: "--font-geist", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Citryn | Software & managed services",
  description: "Bring your brand, website, and marketing into focus. Explore Citryn’s services and ONYX, or start a conversation about your next project.",
  robots: { index: indexable, follow: indexable },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }}/></head>
      <body><PreferencesProvider>{children}<ScrollBlur/><Analytics/></PreferencesProvider></body>
    </html>
  );
}
