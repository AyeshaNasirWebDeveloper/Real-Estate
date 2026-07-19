import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Luxury Real Estate",
  description:
    "We represents luxury buyers, sellers, and investors across the United States, with the discretion of a private advisor and the reach of a national firm.",
  metadataBase: new URL("https://www.dallasalbert.com"),
  openGraph: {
    title: "Luxury Real Estate",
    description: "Luxury real estate. Exceptional results.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${plex.variable}`}>
      <body className="bg-bone text-ink font-sans antialiased">{children}</body>
    </html>
  );
}
