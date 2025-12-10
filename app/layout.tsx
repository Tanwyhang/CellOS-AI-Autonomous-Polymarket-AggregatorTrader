import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { AICoreProvider } from "../context/AICoreContext";
import { Web3Providers } from "@/components/providers/Web3Providers";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Cell OS | Cobalt Matrix Terminal",
  description: "Autonomous Polymarket Trader Interface",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body
        className="antialiased bg-midnight text-foreground font-mono"
      >
        <Web3Providers>
          <AICoreProvider>
            <Navbar />
            {children}
          </AICoreProvider>
        </Web3Providers>
      </body>
    </html>
  );
}
