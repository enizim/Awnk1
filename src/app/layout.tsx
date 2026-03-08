// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Awnk | عونك",
  description: "Emergency Medical Response - Practitioner Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${inter.className} bg-slate-50 text-slate-900 overflow-x-hidden antialiased`}>
        <div className="mx-auto max-w-md min-h-screen relative shadow-2xl bg-white flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
