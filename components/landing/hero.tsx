"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Partidos", value: "104" },
  { label: "Equipos", value: "48" },
  { label: "Países", value: "3" },
  { label: "Premio MAX", value: "100%" },
];

export function Hero() {
  return (
    <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-32 overflow-hidden">
      {/* Pitch lines background */}
      <div className="absolute inset-0 pitch-lines opacity-50" />

      {/* Glow orbs */}
      <div className="absolute top-20 -left-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute bottom-0 -right-32 h-96 w-96 rounded-full bg-neon/10 blur-3xl" />

      {/* Floating ball */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-[8%] hidden lg:block text-6xl opacity-40"
      >
        ⚽
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -360] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-[6%] hidden lg:block text-4xl opacity-30"
      >
        ⚽
      </motion.div>

      <div className="container-app relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Top badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold mb-8"
          >
            <Zap className="h-3 w-3 animate-pulse" />
            Mundial 2026 · USA · Canadá · México
          </motion.div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.95] text-white">
            ¿Quién sabe{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-gold via-gold-300 to-gold-500 bg-clip-text text-transparent">
                REALMENTE
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-gold origin-left"
              />
            </span>{" "}
            <br className="hidden sm:block" />
            de fútbol?
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed"
          >
            Compite con tus amigos en la{" "}
            <span className="text-white font-semibold">Quiniela Mundialera</span>{" "}
            y demuestra quién es el verdadero campeón del Mundial.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/registro">
              <Button size="xl" className="group">
                Entrar a la Liga
                <ArrowRight className="ml-1 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="#ranking">
              <Button size="xl" variant="outline">
                <BarChart3 />
                Ver Ranking
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-4 sm:p-6"
              >
                <div className="font-display text-3xl sm:text-4xl text-gradient-gold">
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm text-white/50 mt-1 uppercase tracking-wider">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
