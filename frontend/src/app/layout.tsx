import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tienda Inella · Moda Urbana & iPhones Premium",
  description: "Ropa y tecnología seleccionada con envío rápido a todo el país y garantía oficial.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={cn("font-sans antialiased selection:bg-brand-500 selection:text-white", GeistSans.variable)}>
      <body className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
        <SiteHeader />
        <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
