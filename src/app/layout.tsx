import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getNicheStats, getStates, getTopCities } from "@/lib/data";
import { CURRENT_YEAR, SITE } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Plumbing Companies in the USA (${CURRENT_YEAR}) | ${SITE.fullName}`,
    template: `%s | ${SITE.fullName}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.fullName,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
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
  const stats = getNicheStats("plumbing");

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer
          topCities={topCities}
          states={states}
          cityCount={stats.cities}
          businessCount={stats.uniqueBusinesses}
        />
        <script async data-id="101516111" src="//static.getclicky.com/js" />
        <noscript>
          <p>
            <img alt="Clicky" width={1} height={1} src="//in.getclicky.com/101516111ns.gif" />
          </p>
        </noscript>
      </body>
    </html>
  );
}
