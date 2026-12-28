import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import { INTRO_GATE } from "@/components/autodrive/introGate";
import "./globals.css";

// A DIN-like face drawn from road signs and number plates. Two weights only:
// 400 for everything, 500 for small labels.
const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "AutoDrive | Luxury cars in Makati",
  description:
    "Explore our premium collection of cars and book a test drive at our Makati showroom.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning={true}>
      <body className={`${barlow.className} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
        {children}
      </body>
    </html>
  );
}
