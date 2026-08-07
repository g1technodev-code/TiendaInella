import Link from "next/link";
import Image from "next/image";
import { Share2, Globe, MessageCircle, Mail, Phone, MapPin, ShieldCheck, CreditCard } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-[#181818] pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#181818]">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-10 px-3 rounded-lg bg-[#0A0A0A] border border-[#333333] flex items-center justify-center overflow-hidden">
                <Image
                  src="/logo-inla.jpeg"
                  alt="INLA Logo"
                  width={120}
                  height={35}
                  className="h-7 w-auto object-contain brightness-110"
                />
              </div>
            </Link>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              E-commerce exclusivo de indumentaria urbana y tecnología seleccionada. Calidad verificada, atención directa y despacho prioritario a todo el país.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-lg bg-[#111111] hover:bg-[#181818] border border-[#202020] text-neutral-300 hover:text-white transition-colors" aria-label="Comunidad">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-lg bg-[#111111] hover:bg-[#181818] border border-[#202020] text-neutral-300 hover:text-white transition-colors" aria-label="Social">
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/542645703023"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#111111] hover:bg-[#181818] border border-[#202020] text-emerald-400 hover:text-emerald-300 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">Navegación</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-400">
              <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
              <Link href="/productos" className="hover:text-white transition-colors">Catálogo Completo</Link>
              <Link href="/productos" className="hover:text-white transition-colors">Moda & Indumentaria</Link>
              <Link href="/productos" className="hover:text-white transition-colors">iPhones & Tech</Link>
              <Link href="/admin" className="hover:text-white transition-colors text-neutral-400">Panel Admin</Link>
            </div>
          </div>

          {/* Col 3: Customer Help & Policies */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">Garantía & Soporte</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-400">
              <a href="#" className="hover:text-white transition-colors">Preguntas Frecuentes</a>
              <a href="#" className="hover:text-white transition-colors">Seguimiento de Envíos</a>
              <a href="#" className="hover:text-white transition-colors">Políticas de Devolución</a>
              <a href="#" className="hover:text-white transition-colors">Garantía Oficial</a>
            </div>
          </div>

          {/* Col 4: Contact */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">Contacto</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>contacto@tiendainella.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>+54 264 570-3023</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>San Juan, Argentina</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & payment methods */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} INLA. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 font-medium text-neutral-400">
              <CreditCard className="w-4 h-4 text-neutral-400" /> MercadoPago / Efectivo / Transferencia
            </span>
            <span className="flex items-center gap-1 font-medium text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> SSL Encrypted
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
