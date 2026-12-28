import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import { AUTHOR } from "@/components/autodrive/data";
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
  title: "AutoDrive | Interactive car showroom, Islamabad",
  description:
    "A dark garage, four cars and a light switch. A proof-of-work website by Muhammad Awais Abdullah.",
  authors: [AUTHOR],
  creator: AUTHOR.name,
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
