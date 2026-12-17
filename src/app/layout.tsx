import type { Metadata, Viewport } from "next";
import { Anton, Inter, Playfair_Display } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const inter = Inter({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
});

const description =
  "Apex R7 Films (ApexR7) is a Mumbai-based creative production company — films, music videos and visuals, made end-to-end by our own in-house team.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Apex R7 Films (ApexR7) — Creative Production Company, Mumbai",
  description,
  alternates: { canonical: "/" },
  keywords: ["ApexR7 Films", "Apex R7", "production company Mumbai", "music video production", "film production Mumbai", "Raanjhana"],
  openGraph: {
    title: "ApexR7 Films — Kahaani aapki, Frame humara.",
    description,
    url: site.url,
    siteName: site.name,
    images: [{ url: "/raanjhana.jpg", width: 1280, height: 720, alt: "Raanjhana — an ApexR7 Films production" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "ApexR7 Films", description, images: ["/raanjhana.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${anton.variable} ${inter.variable} ${playfair.variable}`}>
      <body>
        <noscript>
          <style>{`.rv{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
