import type { Metadata } from "next";
import { Orbitron, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

// Sci-fi display font — used for the logo, ids, and headers
const orbitron = Orbitron({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-orbitron",
});

// Body font with Thai support — used for names, badges, general text
const notoThai = Noto_Sans_Thai({
  weight: ["400", "500", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-thai",
});

export const metadata: Metadata = {
  title: "Pokémon Quiz",
  description: "A holographic Pokédex scanner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${orbitron.variable} ${notoThai.variable}`}>
        {children}
      </body>
    </html>
  );
}