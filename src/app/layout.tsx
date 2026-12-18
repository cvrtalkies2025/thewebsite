import type { Metadata } from "next";
import {
  Allura,
  Big_Shoulders,
  Bricolage_Grotesque,
  Space_Grotesk,
  Space_Mono,
} from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-allura",
  display: "swap",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-big-shoulders",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.institution} Film Club`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "CVR TALKIES is the filmmaking and cinema appreciation club of CVR College of Engineering, Telangana, India. The art of seeing. The craft of creating.",
  verification: {
    google: "e7eOeZiolJ6ki-8yZu5xHiOqjGqtcjM-pO_oFTiFz5g",
  },
  icons: {
    icon: SITE_CONFIG.assets.logoSrc,
  },
  openGraph: {
    title: `${SITE_CONFIG.brandName} — The Art of Seeing. The Craft of Creating.`,
    description:
      "A cinematic creative platform for aspiring filmmakers at CVR College of Engineering: events, competitions, CINEDEX film education, and community.",
    type: "website",
    siteName: SITE_CONFIG.brandName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${spaceGrotesk.variable} ${spaceMono.variable} ${allura.variable} ${bigShoulders.variable}`}
    >
      <body className="min-h-screen bg-cinema-black font-sans text-warm-ivory antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[3px] focus:bg-cinema-red focus:px-4 focus:py-2 focus:font-sans focus:text-[14px] focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PL5DNVW4"
          strategy="afterInteractive"
        />
        <Script id="google-tag-data-layer" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}
