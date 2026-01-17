import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Importaciones de Layout
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veritus Studio | Base Maestra Pro",
  description: "Starter optimizado con Sanity, Framer Motion y Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body 
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-white text-slate-900`}
      >
        {/* Navbar se mantiene arriba */}
        <Navbar />

        {/* El main crece para empujar al footer hacia abajo (flex-1) */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer al final de todas las páginas */}
        <Footer />
      </body>
    </html>
  );
}