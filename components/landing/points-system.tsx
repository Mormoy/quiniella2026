"use client";
import { motion } from "framer-motion";
import { Crosshair, Trophy, Equal, Target, Flame, Sparkles } from "lucide-react";

const points = [
  {
    icon: Crosshair,
    title: "Resultado exacto",
    points: "10",
    description: "Adivinaste el marcador completo.",
    accent: "gold",
  },
  {
    icon: Trophy,
    title: "Ganador correcto",
    points: "5",
    description: "Acertaste qué equipo gana.",
    accent: "neon",
  },
  {
    icon: Equal,
    title: "Empate correcto",
    points: "5",
    description: "Predijiste un empate y se dio.",
    accent: "neon",
  },
  {
    icon: Target,
    title: "Goles exactos",
    points: "2",
    description: "Por cada equipo cuyos goles aciertes.",
    accent: "white",
  },
  {
    icon: Flame,
    title: "Racha de 3",
    points: "+5",
    description: "Bonus por 3 partidos seguidos acertando ganador.",
    accent: "orange",
  },
  {
    icon: Sparkles,
    title: "Racha de 5 + Semis/Final",
    points: "+10 / x2",
    description: "Bonus por 5 seguidos y puntos dobles en semis y final.",
    accent: "purple",
  },
];

const accentClasses: Record<string, string> = {
  gold: "from-gold-400/30 to-gold-600/10 border-gold/30 text-gold",
  neon: "from-neon-400/30 to-neon-600/10 border-neon/30 text-neon",
  white: "from-white/15 to-white/5 border-white/20 text-white",
  orange: "from-orange-400/30 to-red-500/10 border-orange-400/30 text-orange-300",
  purple: "from-purple-400/30 to-pink-500/10 border-purple-400/30 text-purple-300",
};

export function PointsSystem() {
  return (
    <section id="puntos" className="py-24 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="container-app relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs uppercase tracking-wider text-gold mb-4">
            Sistema de puntos
          </div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-tight">
            Más aciertos. <span className="text-gradient-gold">Más puntos.</span>
          </h2>
          <p className="mt-4 text-white/60 max-w-2xl mx-auto">
            Cada predicción cuenta. Las rachas y las fases finales valen el
            doble — así que cada partido es decisivo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${accentClasses[p.accent]} p-6`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="rounded-xl bg-white/10 p-3">
                  <p.icon className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <div className="font-display text-4xl leading-none">
                    {p.points}
                  </div>
                  <div className="text-xs uppercase tracking-wider opacity-70 mt-1">
                    pts
                  </div>
                </div>
              </div>
              <h3 className="font-display text-xl tracking-wide text-white">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-white/60">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
