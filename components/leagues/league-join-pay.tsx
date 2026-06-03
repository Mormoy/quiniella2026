"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, CreditCard, Check, LogIn } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

interface Props {
  leagueId: string;
  isMember: boolean;
  hasPaid: boolean;
  isFree: boolean;
  entryFeeLabel: string;
}

export function LeagueJoinPay({
  leagueId,
  isMember,
  hasPaid,
  isFree,
  entryFeeLabel,
}: Props) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  // Ya inscrito y pagado (o liga gratis y es miembro)
  if (hasPaid || (isFree && isMember)) {
    return (
      <Card className="border-neon/20 bg-neon/5">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="rounded-full bg-neon/20 p-3">
            <Check className="h-6 w-6 text-neon" />
          </div>
          <div>
            <h3 className="font-display text-xl tracking-wide text-neon">
              {isFree ? "Estás dentro" : "Inscripción confirmada"}
            </h3>
            <p className="text-sm text-white/60">
              Ya compites en esta liga. Tus predicciones cuentan aquí.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  async function joinFree() {
    setLoading(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return setLoading(false);

    const { error } = await supabase
      .from("league_members")
      .upsert(
        { league_id: leagueId, user_id: user.id, paid: true, role: "member" },
        { onConflict: "league_id,user_id" }
      );

    if (error) {
      toast({ variant: "destructive", title: "Error", description: error.message });
      setLoading(false);
      return;
    }
    toast({ variant: "success", title: "¡Te uniste a la liga!" });
    router.refresh();
  }

  async function pay() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leagueId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "No se pudo crear el checkout");
      }
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
      setLoading(false);
    }
  }

  return (
    <Card className="border-gold/20">
      <CardContent className="p-6">
        <h3 className="font-display text-xl tracking-wide">
          {isFree ? "Únete a la liga" : "Completa tu inscripción"}
        </h3>
        <p className="text-sm text-white/60 mt-1">
          {isFree
            ? "Esta liga es gratis. Únete para aparecer en el ranking."
            : `Paga ${entryFeeLabel} para entrar al pozo y competir en el ranking de esta liga.`}
        </p>
        <div className="mt-4">
          {isFree ? (
            <Button
              size="lg"
              variant="neon"
              onClick={joinFree}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" /> : <LogIn />}
              Unirme gratis
            </Button>
          ) : (
            <Button size="lg" variant="neon" onClick={pay} disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : <CreditCard />}
              Pagar {entryFeeLabel} e inscribirme
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
