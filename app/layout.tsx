import type { Metadata, Viewport } from "next";
import { Playfair_Display, Lato, Cormorant_Garamond } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HideOnAdmin from "@/components/layout/HideOnAdmin";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["300", "400", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#F9F7F2",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://neevampradhan.com"),
  title: {
    default: "Neeva M. Pradhan | Author · Philanthropist · Mindfulness Leader",
    template: "%s | Neeva M. Pradhan",
  },
  description:
    "Author, philanthropist & International Corporate Trainer. Bridging mindfulness, cultural preservation, and leadership across Nepal and the globe.",
  keywords: [
    "mindfulness trainer Nepal",
    "corporate wellness",
    "cultural preservation",
    "Daya Foundation",
    "Art of Living Nepal",
    "Rotary Kathmandu",
    "author memoir",
    "philanthropy",
  ],
  authors: [{ name: "Neeva Mathema Pradhan", url: "https://neevampradhan.com" }],
  creator: "Neeva Mathema Pradhan",
  openGraph: {
    type: "website",
    locale: "en_NP",
    url: "https://neevampradhan.com",
    siteName: "Neeva M. Pradhan",
    title: "Neeva M. Pradhan | Author · Philanthropist · Mindfulness Leader",
    description:
      "Author, philanthropist & International Corporate Trainer. Bridging mindfulness, cultural preservation, and leadership.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neeva M. Pradhan",
    description: "Author · Philanthropist · Mindfulness Leader",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable} ${cormorant.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#8B7500] focus:text-white focus:text-sm"
        >
          Skip to content
        </a>
        <HideOnAdmin>
          <Navbar />
        </HideOnAdmin>
        <main id="main">{children}</main>
        <HideOnAdmin>
          <Footer />
        </HideOnAdmin>
      </body>
    </html>
  );
}
