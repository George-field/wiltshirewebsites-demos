import type { Metadata } from "next";
import { Caveat, Inter, Montserrat } from "next/font/google";
import { SITE_URL } from "./_site/url";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["600"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "7C's Cabs | Private hire in Calne, Chippenham & Corsham",
  description:
    "Airport transfers, nights out, weddings and local journeys across North Wiltshire. Call 07375 414304.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${montserrat.variable} ${inter.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
