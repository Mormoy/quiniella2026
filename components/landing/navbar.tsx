"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-midnight-300/70 backdrop-blur-xl"
    >
      <div className="container-app flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Trophy className="h-6 w-6 text-gold transition-transform group-hover:scale-110" />
            <div className="absolute inset-0 blur-md bg-gold/40" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-wider text-white">
              QUINIELA
            </span>
            <span className="font-display text-[10px] tracking-[0.3em] text-gold">
              MUNDIALERA
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <Link href="#como-funciona" className="hover:text-white transition">
            ¿Cómo funciona?
          </Link>
          <Link href="#puntos" className="hover:text-white transition">
            Puntos
          </Link>
          <Link href="#ranking" className="hover:text-white transition">
            Ranking
          </Link>
          <Link href="#premios" className="hover:text-white transition">
            Premios
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden sm:block">
            <Button variant="ghost" size="sm">
              Iniciar sesión
            </Button>
          </Link>
          <Link href="/registro">
            <Button size="sm">Entrar a la Liga</Button>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
