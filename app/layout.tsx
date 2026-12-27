import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OMR Fresh Fish — Fresh Seafood, Delivered to Your Doorstep",
  description:
    "Experience the goodness of fresh fish and seafood, carefully sourced, hygienically handled, and delivered to your home in Chennai's OMR region.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-[#11181c] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
