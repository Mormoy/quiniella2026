"use client";
import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";

const prizes = [
  {
    place: "🥈 Segundo Lugar",
    percent: "30%",
    description: "Una temporada gloriosa también merece premio.",
    icon: Medal,
    color: "from-slate-300/30 to-slate-500/10",
    border: "border-slate-300/30",
    text: "text-slate-200",
    order: "order-2 sm:order-1",
    scale: "sm:scale-95",
  },
  {
    place: "🥇 Primer Lugar",
    percent: "55%",
    description: "El verdadero campeón del Mundial entre amigos.",
    icon: Trophy,
    color: "from-gold-400/30 to-gold-600/10",
    border: "border-gold/40",
    text: "text-gold",
    order: "order-1 sm:order-2",
    scale: "sm:scale-110",
  },
  {
    place: "🥉 Tercer Lugar",
    percent: "15%",
    description: "Subir al podio nunca sabe mal.",
    icon: Award,
    color: "from-orange-400/30 to-amber-600/10",
    border: "border-orange-400/30",
    text: "text-orange-300",
    order: "order-3",
    scale: "sm:scale-90",
  },
];

export function Prizes() {
  return (
    <section id="premios" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.03] to-transparent pointer-events-none" />

      <div className="container-app relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs uppercase tracking-wider text-gold mb-4">
            El Pozo
          </div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-tight">
            Premios para el <span className="text-gradient-gold">Podio</span>
          </h2>
          <p className="mt-4 text-white/60 max-w-2xl mx-auto">
            Repartimos el <span className="text-white font-semibold">90% del pozo</span> entre los tres
            primeros lugares. Mientras más amigos invites, más grande el premio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto items-end">
          {prizes.map((prize, i) => (
            <motion.div
              key={prize.place}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className={`${prize.order} ${prize.scale} relative`}
            >
              <div
                className={`rounded-3xl border-2 ${prize.border} bg-gradient-to-br ${prize.color} backdrop-blur-xl p-8 text-center relative overflow-hidden`}
              >
                {i === 1 && (
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 px-3 py-1 rounded-b-lg bg-gold text-midnight text-[10px] uppercase tracking-wider font-bold">
                    Top 1
                  </div>
                )}

                <prize.icon className={`h-12 w-12 mx-auto ${prize.text}`} />
                <div className={`font-display text-6xl mt-4 ${prize.text}`}>
                  {prize.percent}
                </div>
                <div className={`text-xs uppercase tracking-[0.2em] ${prize.text} opacity-70 mt-1`}>
                  del pozo
                </div>
                <h3 className="mt-6 font-display text-2xl tracking-wide text-white">
                  {prize.place}
                </h3>
                <p className="mt-2 text-sm text-white/60">{prize.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 max-w-2xl mx-auto text-center glass rounded-2xl p-6"
        >
          <p className="text-sm text-white/70 leading-relaxed">
            <span className="text-gold font-semibold">El 90% del pozo</span> se
            reparte entre los ganadores.{" "}
            <span className="text-white/50">
              El 10% restante se destina a costos tecnológicos, infraestructura
              y automatizaciones.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
