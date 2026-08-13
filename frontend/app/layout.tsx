import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "../styles/global.css";
import Providers from "./providers";
import { ThemeInitializer } from "@/components/ThemeInitializer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PraxiaOne - AI-Driven Personalized Wellness",
  description: "Your Health, Your Data, Your Way. Connect labs, care plans, wearables, and self-reported wellness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="classic">
      <body className={inter.className}>
        <ThemeInitializer />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
