import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { IBM_Plex_Mono, Roboto_Slab } from "next/font/google";
import { bootScript } from "@/components/site/boot-script";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const vga = localFont({ src: "./fonts/WebPlus_IBM_VGA_8x16.woff", variable: "--vga", display: "block" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--plex" });
const slab = Roboto_Slab({ subsets: ["latin"], weight: "800", variable: "--slab" });

const title = `${profile.name}, full-stack developer`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.intro,
  alternates: { canonical: "/" },
  verification: { google: "yHNQLjsgrmRPfF3IFQ-n9sHZgnJ4HH6dOIMVDC17Mqs" },
  openGraph: { title, description: profile.intro, url: "/", siteName: profile.name, type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${vga.variable} ${plex.variable} ${slab.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: bootScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
