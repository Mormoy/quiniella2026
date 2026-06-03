import { LegalShell } from "@/components/legal/legal-shell";
import { Crosshair, Trophy, Equal, Target, Flame, Sparkles, Clock, Calculator } from "lucide-react";

export const metadata = { title: "Reglas del juego · Quiniela Mundialera" };

const points = [
  { icon: Crosshair, title: "Resultado exacto", pts: "10 pts", desc: "Aciertas el marcador completo (ej: predices 2-1 y queda 2-1)." },
  { icon: Trophy, title: "Ganador correcto", pts: "5 pts", desc: "Aciertas qué equipo gana, aunque no el marcador exacto." },
  { icon: Equal, title: "Empate correcto", pts: "5 pts", desc: "Predices empate y el partido termina empatado." },
  { icon: Target, title: "Goles exactos por equipo", pts: "+2 pts", desc: "Por cada equipo cuyos goles aciertes (acumulable)." },
  { icon: Flame, title: "Racha de 3", pts: "+5 pts", desc: "Bonus por acertar el ganador en 3 partidos seguidos." },
  { icon: Sparkles, title: "Racha de 5 + Semis/Final", pts: "+10 / x2", desc: "Bonus por 5 seguidos, y puntos dobles en semifinales y final." },
];

export default function ReglasPage() {
  return (
    <LegalShell title="Reglas del juego">
      <p>
        La Quiniela Mundialera premia el conocimiento de fútbol. Predices los
        marcadores antes de cada partido y ganas puntos según qué tan cerca
        estuviste del resultado real. Estas son las reglas:
      </p>

      <h2 className="font-display text-2xl tracking-wide text-white pt-2">
        Sistema de puntos
      </h2>
      <div className="grid sm:grid-cols-2 gap-4 not-prose">
        {points.map((p) => (
          <div key={p.title} className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-2">
              <div className="rounded-xl bg-white/10 p-2.5">
                <p.icon className="h-5 w-5 text-gold" />
              </div>
              <span className="font-display text-2xl text-gradient-gold">
                {p.pts}
              </span>
            </div>
            <h3 className="font-semibold text-white">{p.title}</h3>
            <p className="text-sm text-white/60 mt-1">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 not-prose">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-neon/10 border border-neon/20 p-3">
            <Clock className="h-6 w-6 text-neon" />
          </div>
          <div>
            <h3 className="font-display text-lg tracking-wide text-white">
              Cierre de predicciones
            </h3>
            <p className="text-sm text-white/60 mt-1">
              Cada predicción se cierra automáticamente 5 minutos antes del
              inicio del partido. Puedes editarla cuantas veces quieras hasta ese
              momento. Después, queda bloqueada.
            </p>
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-6 not-prose">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-gold/10 border border-gold/20 p-3">
            <Calculator className="h-6 w-6 text-gold" />
          </div>
          <div>
            <h3 className="font-display text-lg tracking-wide text-white">
              Cómo se calculan los puntos
            </h3>
            <p className="text-sm text-white/60 mt-1">
              Los puntos se calculan automáticamente al finalizar cada partido,
              según el resultado oficial. Las semifinales y la final valen el
              doble. Tu posición en el ranking se actualiza en vivo.
            </p>
          </div>
        </div>
      </div>

      <h2 className="font-display text-2xl tracking-wide text-white pt-2">
        Ejemplo
      </h2>
      <p>
        El partido real termina <strong>España 2 - 1 Alemania</strong>:
      </p>
      <ul className="space-y-2 not-prose">
        <li className="glass rounded-xl p-4 text-sm">
          Predijiste <strong className="text-white">2-1</strong> →{" "}
          <span className="text-gold font-semibold">10 puntos</span> (resultado exacto)
        </li>
        <li className="glass rounded-xl p-4 text-sm">
          Predijiste <strong className="text-white">3-1</strong> →{" "}
          <span className="text-gold font-semibold">7 puntos</span> (ganador correcto 5 + goles visitante 2)
        </li>
        <li className="glass rounded-xl p-4 text-sm">
          Predijiste <strong className="text-white">1-0</strong> →{" "}
          <span className="text-gold font-semibold">5 puntos</span> (ganador correcto)
        </li>
        <li className="glass rounded-xl p-4 text-sm">
          Predijiste <strong className="text-white">0-2</strong> →{" "}
          <span className="text-white/40 font-semibold">0 puntos</span> (ganador equivocado)
        </li>
      </ul>
    </LegalShell>
  );
}
