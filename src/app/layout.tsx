import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const head = Space_Grotesk({ subsets: ["latin"], variable: "--font-head" });
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });

export const metadata: Metadata = {
  title: "Akshidha RN | Full Stack Developer",
  description: "Full Stack Developer building fast, modern web apps.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${head.variable} ${code.variable}`}>
      <body>{children}</body>
    </html>
  );
}