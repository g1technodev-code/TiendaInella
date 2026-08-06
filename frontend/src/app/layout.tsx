import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tienda Inella",
  description: "Ropa y tecnología en un solo lugar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={cn("font-sans", GeistSans.variable)}>
      <body className="min-h-screen bg-neutral-50 text-neutral-900">
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
