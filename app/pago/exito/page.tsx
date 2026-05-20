import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 pitch-lines opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-neon/5 via-transparent to-transparent" />

      <div className="relative max-w-lg w-full glass rounded-3xl p-10 text-center">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-neon/20 mb-6 animate-pulse-glow">
          <CheckCircle2 className="h-12 w-12 text-neon" />
        </div>

        <h1 className="font-display text-4xl tracking-tight">
          ¡Estás <span className="text-gradient-neon">DENTRO</span>!
        </h1>
        <p className="text-white/70 mt-4">
          Tu inscripción a la Quiniela Mundialera 2026 fue confirmada.
          Prepárate para predecir, competir y ganar.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-3 text-center">
          <div className="glass rounded-xl p-3">
            <div className="font-display text-2xl text-gold">104</div>
            <div className="text-[10px] uppercase text-white/40">Partidos</div>
          </div>
          <div className="glass rounded-xl p-3">
            <div className="font-display text-2xl text-neon">10</div>
            <div className="text-[10px] uppercase text-white/40">Pts máx</div>
          </div>
          <div className="glass rounded-xl p-3">
            <div className="font-display text-2xl text-gold">1</div>
            <div className="text-[10px] uppercase text-white/40">Ganador</div>
          </div>
        </div>

        <div className="mt-8">
          <Link href="/dashboard">
            <Button size="xl" className="w-full">
              Ir al dashboard
              <ArrowRight />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
