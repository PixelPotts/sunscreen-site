import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Desert Shield Sun Screens | Professional Solar Screen Installation",
  description:
    "Block up to 90% of heat and save 25-60% on cooling costs. Professional sun screen installation with free estimates. Licensed, bonded, insured.",
  keywords:
    "sun screens, solar screens, window screens, patio shade, screen installation, energy savings",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body className="bg-white text-neutral-800 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCTA />
      </body>
    </html>
  );
}
