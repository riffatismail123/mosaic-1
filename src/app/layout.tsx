// src/app/layout.tsx
import "./globals.css"; // Tailwind base
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Riffat Ismail | Academic Consultant",
  description: "Guidance for Academic Research & PhD",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white min-h-screen relative">
        {/* Glass overlay can be applied in pages or globally */}
        <Navbar />

        {/* Main page content */}
        <main className="relative z-10">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
