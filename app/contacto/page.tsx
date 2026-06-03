import { Mail, MessageCircle, Trophy } from "lucide-react";
import { LegalShell } from "@/components/legal/legal-shell";

export const metadata = { title: "Contacto · Quiniela Mundialera" };

export default function ContactoPage() {
  return (
    <LegalShell title="Contacto">
      <p>
        ¿Tienes dudas, sugerencias o problemas con tu cuenta? Estamos para
        ayudarte. Escríbenos por cualquiera de estos medios:
      </p>

      <div className="grid sm:grid-cols-2 gap-4 not-prose">
        <a
          href="mailto:soporte@quinielamundialera.com"
          className="glass rounded-2xl p-6 hover:border-gold/30 transition-all block"
        >
          <Mail className="h-7 w-7 text-gold mb-3" />
          <h3 className="font-display text-lg tracking-wide text-white">
            Correo
          </h3>
          <p className="text-sm text-white/60 mt-1">
            soporte@quinielamundialera.com
          </p>
        </a>

        <div className="glass rounded-2xl p-6">
          <MessageCircle className="h-7 w-7 text-neon mb-3" />
          <h3 className="font-display text-lg tracking-wide text-white">
            Tu organizador de liga
          </h3>
          <p className="text-sm text-white/60 mt-1">
            Para temas de premios o de tu grupo, contacta a quien creó tu liga
            privada.
          </p>
        </div>
      </div>

      <p className="text-sm text-white/40 border-t border-white/10 pt-6">
        Reemplaza el correo de ejemplo por tu dirección real de soporte antes de
        lanzar.
      </p>
    </LegalShell>
  );
}
