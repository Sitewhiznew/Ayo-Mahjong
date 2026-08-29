import { Bebas_Neue, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  weight: "400",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Ayo Mahjong",
  description: "Ayo Mahjong",
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${bebasNeue.variable} ${dmSans.variable} ${spaceMono.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen flex flex-col bg-ivory text-ink font-sans relative">
        {children}
      </body>
    </html>
  );
}
