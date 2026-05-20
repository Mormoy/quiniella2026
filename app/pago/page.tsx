import { redirect } from "next/navigation";
import { Trophy, Check, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ENTRY_FEE_CENTS, CURRENCY } from "@/lib/stripe";
import { formatCurrency } from "@/lib/utils";
import { PayButton } from "@/components/payment/pay-button";

export default async function PaymentPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/pago");

  const { data: profile } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profile?.paid) redirect("/dashboard");

  const features = [
    "Predice los 104 partidos del Mundial",
    "Compite en el ranking en vivo",
    "Gana premios por podio (55% / 30% / 15%)",
    "Bonus por rachas y fases finales",
    "Estadísticas y gráficos personales",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 pitch-lines opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 bg-gold/10 rounded-full blur-3xl" />

      <div className="relative max-w-lg w-full">
        <div className="text-center mb-8">
          <Trophy className="h-12 w-12 text-gold mx-auto mb-4" />
          <h1 className="font-display text-4xl tracking-tight">
            Inscríbete a la <span className="text-gradient-gold">Liga</span>
          </h1>
          <p className="text-white/60 mt-2">Un solo pago. Todo el Mundial.</p>
        </div>

        <div className="glass rounded-3xl p-8 border-gold/30 relative overflow-hidden">
          <div className="absolute -top-px left-1/2 -translate-x-1/2 px-4 py-1 rounded-b-lg bg-gold text-midnight text-xs uppercase tracking-wider font-bold flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> Pase Completo
          </div>

          <div className="text-center pt-4">
            <div className="font-display text-6xl text-gradient-gold">
              {formatCurrency(ENTRY_FEE_CENTS, CURRENCY)}
            </div>
            <p className="text-xs uppercase tracking-wider text-white/40 mt-2">
              Inscripción única · Sin renovaciones
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <Check className="h-5 w-5 text-neon shrink-0 mt-0.5" />
                <span className="text-white/80">{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <PayButton />
          </div>

          <p className="mt-4 text-[11px] text-center text-white/40">
            Pago seguro procesado por Stripe. 90% del pozo se reparte entre los
            ganadores.
          </p>
        </div>
      </div>
    </div>
  );
}
