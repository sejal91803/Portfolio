import type { Metadata } from "next";
import { Orbitron, Rajdhani, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import ParticlesCanvas from "@/components/Background/ParticlesCanvas";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-orbitron",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-share-tech-mono",
});

export const metadata: Metadata = {
  title: "Sejal | AI Portfolio",
  description: "Sejal — AI & Computer Science Portfolio. An immersive journey through code, robotics, and the future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} ${shareTechMono.variable}`}
    >
      <body className="font-body bg-bg-deep text-text overflow-x-hidden antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        <ParticlesCanvas />
        {children}
      </body>
    </html>
  );
}
