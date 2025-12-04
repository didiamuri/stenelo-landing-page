import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stenelo — La plateforme tout-en-un pour Salons, Spas & Barbershops",
  description:
    "Réservations, point de vente, CRM, fidélité, abonnements, marketing, RH et plus — dans une seule solution SaaS pour votre salon de beauté, spa ou barbershop.",
  keywords:
    "salon de beauté, spa, barbershop, gestion salon, réservation en ligne, CRM beauté, POS salon, logiciel salon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
