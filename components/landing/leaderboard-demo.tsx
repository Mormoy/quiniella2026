"use client";
import { motion } from "framer-motion";
import { Trophy, Flame, TrendingUp } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const players = [
  { rank: 1, name: "ElProfeBaca", points: 248, hits: 21, streak: 6, country: "🇲🇽" },
  { rank: 2, name: "Diego_10", points: 235, hits: 19, streak: 4, country: "🇦🇷" },
  { rank: 3, name: "Camila_FC", points: 220, hits: 18, streak: 3, country: "🇨🇴" },
  { rank: 4, name: "RodriDT", points: 198, hits: 17, streak: 2, country: "🇺🇾" },
  { rank: 5, name: "Sofia_GK", points: 184, hits: 16, streak: 5, country: "🇪🇸" },
  { rank: 6, name: "Matías", points: 171, hits: 15, streak: 1, country: "🇨🇱" },
];

const rankColors = ["text-gold", "text-white/80", "text-orange-400"];

export function LeaderboardDemo() {
  return (
    <section id="ranking" className="py-24 relative">
      <div className="container-app">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1 text-xs uppercase tracking-wider text-neon mb-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-neon opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
            </span>
            Ranking en vivo
          </div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-tight">
            Lucha por el <span className="text-gradient-gold">#1</span>
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            Mira tu posición actualizada en tiempo real cada vez que termina un
            partido.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl overflow-hidden max-w-3xl mx-auto"
        >
          {/* Header */}
          <div className="grid grid-cols-12 gap-3 px-6 py-4 border-b border-white/10 text-xs uppercase tracking-wider text-white/40 font-semibold">
            <div className="col-span-1">#</div>
            <div className="col-span-5">Jugador</div>
            <div className="col-span-2 text-center">Aciertos</div>
            <div className="col-span-2 text-center">Racha</div>
            <div className="col-span-2 text-right">Puntos</div>
          </div>

          {/* Rows */}
          {players.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
              className={`grid grid-cols-12 gap-3 items-center px-6 py-4 border-b border-white/5 last:border-0 ${
                p.rank === 1
                  ? "bg-gradient-to-r from-gold/5 to-transparent"
                  : ""
              }`}
            >
              <div
                className={`col-span-1 font-display text-2xl ${
                  rankColors[p.rank - 1] || "text-white/50"
                }`}
              >
                {p.rank === 1 && <Trophy className="h-5 w-5 inline" />}
                {p.rank !== 1 && p.rank}
              </div>
              <div className="col-span-5 flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback>
                    {p.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-sm flex items-center gap-1.5">
                    {p.name} <span>{p.country}</span>
                  </div>
                  {p.rank === 1 && (
                    <div className="text-[10px] uppercase tracking-wider text-gold font-bold">
                      Líder de la liga
                    </div>
                  )}
                </div>
              </div>
              <div className="col-span-2 text-center text-sm text-white/70">
                {p.hits}
              </div>
              <div className="col-span-2 text-center">
                <span className="inline-flex items-center gap-1 text-sm text-orange-300">
                  <Flame className="h-3.5 w-3.5" />
                  {p.streak}
                </span>
              </div>
              <div className="col-span-2 text-right">
                <span className="font-display text-2xl text-gradient-gold">
                  {p.points}
                </span>
                <span className="text-xs text-white/40 ml-1">pts</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
