"use client";
import { motion } from "framer-motion";
import { UserPlus, Target, TrendingUp, Trophy } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Regístrate",
    description: "Crea tu cuenta con Google o email. Elige tu username y avatar.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Target,
    title: "Predice partidos",
    description: "Marca tu pronóstico de cada partido antes de que empiece.",
    color: "from-gold-400 to-gold-600",
  },
  {
    icon: TrendingUp,
    title: "Suma puntos",
    description: "Gana puntos por aciertos, rachas y predicciones exactas.",
    color: "from-neon-400 to-neon-600",
  },
  {
    icon: Trophy,
    title: "Gana la liga",
    description: "Sube al podio, lleva el pozo y la gloria entre tus amigos.",
    color: "from-purple-500 to-pink-500",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 relative">
      <div className="container-app">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-wider text-white/60 mb-4">
            En 4 pasos
          </div>
          <h2 className="font-display text-4xl sm:text-6xl tracking-tight">
            ¿Cómo funciona?
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            Una experiencia diseñada para que vivas el Mundial como nunca antes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative"
            >
              <div className="glass rounded-2xl p-6 h-full transition-all hover:border-white/20">
                {/* Step number */}
                <div className="absolute -top-3 -right-3 h-10 w-10 rounded-full bg-midnight-100 border border-white/10 flex items-center justify-center font-display text-lg text-gold">
                  {i + 1}
                </div>

                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} shadow-lg`}
                >
                  <step.icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="mt-5 font-display text-2xl tracking-wide">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
