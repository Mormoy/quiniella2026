import Link from "next/link";
import { Trophy } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 mt-12">
      <div className="container-app">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-gold" />
            <span className="font-display text-sm tracking-wider">
              QUINIELA MUNDIALERA · 2026
            </span>
          </div>
          <nav className="flex items-center gap-6 text-xs text-white/50">
            <Link href="/reglas" className="hover:text-white transition">
              Reglas
            </Link>
            <Link href="/terminos" className="hover:text-white transition">
              Términos
            </Link>
            <Link href="/privacidad" className="hover:text-white transition">
              Privacidad
            </Link>
            <Link href="/contacto" className="hover:text-white transition">
              Contacto
            </Link>
          </nav>
          <p className="text-xs text-white/40">
            Hecho con ⚽ para fanáticos del fútbol.
          </p>
        </div>
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[11px] text-white/30 max-w-2xl mx-auto leading-relaxed">
            Esta es una competencia social entre amigos basada en predicciones
            deportivas. No es una plataforma de apuestas ni promueve juegos de
            azar. Juega con responsabilidad.
          </p>
        </div>
      </div>
    </footer>
  );
}
