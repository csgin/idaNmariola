import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Kancelaria Prawnicza | Profesjonalna Pomoc Prawna",
  description: "Profesjonalna kancelaria prawnicza oferująca kompleksową obsługę prawną dla firm i osób prywatnych. Doświadczeni adwokaci i radcowie prawni.",
  keywords: "kancelaria prawnicza, adwokat, radca prawny, pomoc prawna, doradztwo prawne",
  authors: [{ name: "Kancelaria Prawnicza" }],
  openGraph: {
    title: "Kancelaria Prawnicza | Profesjonalna Pomoc Prawna",
    description: "Profesjonalna kancelaria prawnicza oferująca kompleksową obsługę prawną",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
