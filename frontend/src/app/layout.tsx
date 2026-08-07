import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { WhatsAppButton } from "../components/whatsapp-button";
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "INLA · E-Commerce Premium: Ropa & Tecnología",
  description: "Descubrí la colección exclusiva de moda urbana e iPhones premium con garantía y envío rápido a todo el país.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn("font-sans antialiased dark selection:bg-neutral-800 selection:text-white", GeistSans.variable)}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0A0A0A] text-[#FFFFFF] flex flex-col font-sans"
      >
        <SiteHeader />
        <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 flex-1">{children}</main>
        <WhatsAppButton />
        <SiteFooter />
      </body>
    </html>
  );
}
