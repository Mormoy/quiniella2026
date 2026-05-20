import Link from "next/link";
import { Trophy } from "lucide-react";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 pitch-lines opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 bg-neon/10 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 mb-8 group"
        >
          <Trophy className="h-7 w-7 text-gold transition group-hover:scale-110" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl tracking-wider">
              QUINIELA
            </span>
            <span className="font-display text-[10px] tracking-[0.3em] text-gold">
              MUNDIALERA
            </span>
          </div>
        </Link>

        <div className="glass rounded-3xl p-8">
          <h1 className="font-display text-3xl tracking-tight text-center">
            Crea tu cuenta
          </h1>
          <p className="text-center text-white/60 text-sm mt-2">
            Únete a la liga y demuestra tu nivel
          </p>

          <RegisterForm />

          <p className="mt-6 text-center text-sm text-white/60">
            ¿Ya tienes cuenta?{" "}
            <Link
              href="/login"
              className="text-gold font-semibold hover:underline"
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
