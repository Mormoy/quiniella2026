import { LegalShell } from "@/components/legal/legal-shell";

export const metadata = { title: "Términos y Condiciones · Quiniela Mundialera" };

export default function TerminosPage() {
  return (
    <LegalShell title="Términos y Condiciones" updated="25 de mayo de 2026">
      <Section title="1. Qué es Quiniela Mundialera">
        Quiniela Mundialera es una plataforma de <strong>competencia social de
        predicciones deportivas entre amigos</strong>. No es una casa de apuestas
        ni una plataforma de juegos de azar. Los participantes predicen
        resultados de partidos del Mundial y compiten por puntos en un ranking.
      </Section>

      <Section title="2. Inscripción y participación">
        Para participar debes registrar una cuenta y pagar la inscripción de la
        liga correspondiente. La inscripción es un pago único por liga. Al
        inscribirte aceptas estas reglas y el sistema de puntuación publicado en
        la página de Reglas.
      </Section>

      <Section title="3. Pozo y premios">
        El 90% de lo recaudado en cada liga se reparte entre los tres primeros
        lugares del ranking final de esa liga (55% / 30% / 15% por defecto, salvo
        que el organizador de la liga defina otro reparto). El 10% restante se
        destina a costos tecnológicos, infraestructura y mantenimiento de la
        plataforma. El organizador de cada liga privada es responsable de la
        gestión y entrega de los premios de su grupo.
      </Section>

      <Section title="4. Reglas de juego">
        Las predicciones se cierran automáticamente 5 minutos antes del inicio de
        cada partido. Una vez cerradas no pueden modificarse. Los puntos se
        calculan de forma automática según los resultados oficiales. La
        administración puede recalcular puntos en caso de error en la carga de un
        resultado.
      </Section>

      <Section title="5. Conducta del usuario">
        No está permitido crear cuentas múltiples, manipular el sistema ni
        cualquier conducta que afecte la integridad de la competencia. Nos
        reservamos el derecho de suspender cuentas que incumplan estas normas.
      </Section>

      <Section title="6. Reembolsos">
        Por la naturaleza de la competencia, las inscripciones no son
        reembolsables una vez iniciado el torneo, salvo cancelación de la liga por
        parte del organizador antes del primer partido.
      </Section>

      <Section title="7. Responsabilidad">
        La plataforma se ofrece "tal cual". No garantizamos disponibilidad
        ininterrumpida. No nos hacemos responsables por disputas entre miembros de
        una liga privada respecto a la gestión de premios.
      </Section>

      <Section title="8. Cambios">
        Podemos actualizar estos términos. Los cambios relevantes se comunicarán a
        través de la plataforma.
      </Section>

      <p className="text-sm text-white/40 border-t border-white/10 pt-6">
        Este documento es una plantilla orientativa. Antes de operar
        comercialmente, recomendamos revisarlo con un asesor legal y verificar la
        normativa local sobre concursos y competencias.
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
