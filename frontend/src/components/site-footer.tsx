import Link from "next/link";
import { Store, Share2, Globe, MessageCircle, Mail, Phone, MapPin, ShieldCheck, CreditCard } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-800 pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-neutral-800">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-fuchsia-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
                <Store className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Tienda<span className="text-brand-500">Inella</span>
              </span>
            </Link>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              Tienda oficial de indumentaria urbana y tecnología seleccionada. Calidad garantizada, envíos expresos a todo el país y atención personalizada.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors" aria-label="Comunidad">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors" aria-label="Social">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors" aria-label="WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navegación</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-400">
              <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
              <Link href="/productos" className="hover:text-white transition-colors">Catálogo Completo</Link>
              <Link href="/productos?filter=apparel" className="hover:text-white transition-colors">Moda & Indumentaria</Link>
              <Link href="/productos?filter=tech" className="hover:text-white transition-colors">iPhones & Tech</Link>
              <Link href="/carrito" className="hover:text-white transition-colors">Mi Carrito</Link>
            </div>
          </div>

          {/* Col 3: Customer Help & Policies */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Ayuda & Soporte</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-400">
              <a href="#" className="hover:text-white transition-colors">Preguntas Frecuentes</a>
              <a href="#" className="hover:text-white transition-colors">Seguimiento de Envíos</a>
              <a href="#" className="hover:text-white transition-colors">Políticas de Devolución</a>
              <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
              <a href="#" className="hover:text-white transition-colors">Garantía Oficial</a>
            </div>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contacto</h4>
            <div className="flex flex-col gap-2 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                <span>contacto@tiendainella.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                <span>+54 11 9876-5432</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                <span>Buenos Aires, Argentina</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & payment methods */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} TiendaInella. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 font-semibold text-neutral-400">
              <CreditCard className="w-4 h-4 text-brand-400" /> MercadoPago / Visa / MasterCard
            </span>
            <span className="flex items-center gap-1 font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> SSL 256-bit
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
