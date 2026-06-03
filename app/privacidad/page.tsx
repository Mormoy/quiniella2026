import { LegalShell } from "@/components/legal/legal-shell";

export const metadata = { title: "Política de Privacidad · Quiniela Mundialera" };

export default function PrivacidadPage() {
  return (
    <LegalShell title="Política de Privacidad" updated="25 de mayo de 2026">
      <Section title="1. Datos que recopilamos">
        Recopilamos los datos que nos proporcionas al registrarte: nombre de
        usuario, correo electrónico y, si usas Google, tu nombre y foto de perfil.
        También guardamos tus predicciones, puntos y participación en ligas.
      </Section>

      <Section title="2. Cómo usamos tus datos">
        Usamos tus datos para operar la plataforma: mostrar tu perfil en los
        rankings, calcular tus puntos, gestionar tus inscripciones y comunicarte
        información relevante de tus ligas.
      </Section>

      <Section title="3. Proveedores de servicios">
        Nos apoyamos en proveedores de confianza para operar:
        <br />• <strong>Supabase</strong> — autenticación y base de datos.
        <br />• <strong>Stripe</strong> — procesamiento de pagos. No almacenamos
        los datos de tu tarjeta; los gestiona Stripe de forma segura.
        <br />• <strong>Vercel</strong> — alojamiento de la aplicación.
      </Section>

      <Section title="4. Pagos">
        Los pagos se procesan a través de Stripe. La información de tu tarjeta
        nunca pasa por nuestros servidores ni se almacena en nuestra base de
        datos. Solo guardamos el estado del pago (pendiente, exitoso, fallido).
      </Section>

      <Section title="5. Cookies">
        Usamos cookies necesarias para mantener tu sesión iniciada. No usamos
        cookies de publicidad de terceros.
      </Section>

      <Section title="6. Tus derechos">
        Puedes solicitar acceso, corrección o eliminación de tus datos
        escribiéndonos. Al eliminar tu cuenta se borran tus datos personales,
        salvo los registros que debamos conservar por obligaciones legales o
        contables.
      </Section>

      <Section title="7. Seguridad">
        Aplicamos medidas razonables para proteger tus datos, incluyendo control
        de acceso a nivel de base de datos (RLS) y conexiones cifradas. Ningún
        sistema es 100% infalible.
      </Section>

      <Section title="8. Menores de edad">
        La plataforma no está dirigida a menores de 18 años. Si crees que un menor
        nos ha proporcionado datos, contáctanos para eliminarlos.
      </Section>

      <Section title="9. Contacto">
        Para cualquier consulta sobre privacidad, escríbenos desde la página de
        Contacto.
      </Section>

      <p className="text-sm text-white/40 border-t border-white/10 pt-6">
        Plantilla orientativa. Ajústala a la normativa aplicable (por ejemplo
        GDPR en Europa o leyes locales de protección de datos) antes de operar.
      </p>
    </LegalShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl tracking-wide text-white mb-2">
        {title}
      </h2>
      <p>{children}</p>
    </section>
  );
}
