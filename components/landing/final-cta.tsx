"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="py-24 relative">
      <div className="container-app">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-midnight-100 via-midnight-200 to-midnight-300 p-12 sm:p-20 text-center"
        >
          {/* Decorative balls */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-16 -right-16 text-[200px] opacity-5"
          >
            ⚽
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-16 -left-16 text-[200px] opacity-5"
          >
            🏆
          </motion.div>

          {/* Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-64 w-64 bg-gold/20 rounded-full blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs uppercase tracking-wider text-gold mb-6">
              <Sparkles className="h-3 w-3" />
              Plazas limitadas
            </div>

            <h2 className="font-display text-5xl sm:text-7xl tracking-tight">
              La gloria{" "}
              <span className="text-gradient-gold">te espera</span>
            </h2>

            <p className="mt-6 text-lg text-white/70 max-w-xl mx-auto">
              Inscríbete ahora, invita a tus amigos y prepárate para vivir el
              Mundial 2026 como nunca antes.
            </p>

            <div className="mt-10">
              <Link href="/registro">
                <Button size="xl" variant="neon" className="group text-lg">
                  Entrar a la Quiniela
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>

            <p className="mt-6 text-xs text-white/40 uppercase tracking-wider">
              ⚽ El primer partido empieza el 11 de junio de 2026
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
