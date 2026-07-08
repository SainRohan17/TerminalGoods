import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Terminal Goods — Workspace Hardware",
  description:
    "Curated developer accessories and mechanical interfaces. Direct WhatsApp checkout. Shipped globally.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[var(--color-paper)] flex flex-col justify-between">
        <Header />

        <main className="flex-grow w-full px-4 sm:px-6 lg:px-8 pb-6 relative z-10">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
