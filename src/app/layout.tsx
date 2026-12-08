import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getStates, getTopCities } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Best Local Plumbers Across 2,200+ US Cities`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: `${SITE.name} ${SITE.suffix}`,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
  },
  verification: {
    other: {
      "msvalidate.01": "CE2D48AB8E2F8B8A78772A01CB25138D",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const topCities = getTopCities(8);
  const states = getStates();

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer topCities={topCities} states={states} />
      </body>
    </html>
  );
}
