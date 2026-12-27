import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import JsonLd from "./components/JsonLd";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const SITE_URL = "https://www.omrfreshfish.com";
const SITE_NAME = "OMR Fresh Fish";
const DEFAULT_TITLE =
  "OMR Fresh Fish — Fresh Seafood Delivery in OMR, Chennai";
const DEFAULT_DESCRIPTION =
  "Order fresh sea fish, freshwater fish, prawns, crabs, squid, and ready-to-cook seafood online in Chennai's OMR region. Hygienically cleaned, carefully packed, and delivered straight to your doorstep.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#087443",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "food & grocery",
  keywords: [
    "OMR Fresh Fish",
    "fresh fish delivery OMR",
    "seafood delivery Chennai",
    "buy fresh fish online Chennai",
    "fresh prawns OMR Chennai",
    "fresh crab delivery Chennai",
    "Vanjaram fish online Chennai",
    "Seer fish delivery OMR",
    "squid and cuttlefish online Chennai",
    "ready to cook seafood Chennai",
    "freshwater fish delivery OMR",
    "Sholinganallur fish delivery",
    "Perungudi fresh fish",
    "Thoraipakkam seafood delivery",
    "Navalur fresh fish",
    "Siruseri fish delivery",
    "Kelambakkam fresh seafood",
    "hygienic fish shop OMR",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/hero-seafood.jpg",
        width: 1200,
        height: 630,
        alt: "OMR Fresh Fish — fresh salmon steaks, white fish fillets, and prawns on ice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/hero-seafood.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-[#11181c] overflow-x-hidden">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
