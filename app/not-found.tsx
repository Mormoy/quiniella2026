import Link from "next/link";
import { Home, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 pitch-lines opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 bg-gold/10 rounded-full blur-3xl" />

      <div className="relative text-center">
        <div className="text-8xl mb-4">⚽</div>
        <div className="font-display text-7xl sm:text-9xl text-gradient-gold">
          404
        </div>
        <h1 className="font-display text-3xl tracking-tight mt-4">
          Balón fuera
        </h1>
        <p className="text-white/60 mt-2 max-w-md mx-auto">
          Esta página no existe o se fue a tiempo extra. Volvamos a la cancha.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link href="/">
            <Button size="lg">
              <Home className="h-4 w-4" /> Ir al inicio
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="outline">
              <Trophy className="h-4 w-4" /> Mi dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
