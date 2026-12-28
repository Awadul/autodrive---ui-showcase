import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { INTRO_GATE } from "@/components/autodrive/introGate";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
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
      <body className={`${archivo.className} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
        {children}
      </body>
    </html>
  );
}
