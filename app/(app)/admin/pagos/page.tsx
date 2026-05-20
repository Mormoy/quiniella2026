import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatMatchDate } from "@/lib/utils";

export default async function AdminPaymentsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase
    .from("users")
    .select("is_admin")
    .eq("id", user.id)
    .single();
  if (!profile?.is_admin) redirect("/dashboard");

  const { data: payments } = await supabase
    .from("payments")
    .select("*, users(username, email)")
    .order("created_at", { ascending: false });

  const totalRecaudado = (payments ?? [])
    .filter((p: any) => p.status === "succeeded")
    .reduce((acc: number, p: any) => acc + p.amount_cents, 0);

  return (
    <div className="container-app">
      <Link
        href="/admin"
        className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Volver al panel
      </Link>
      <h1 className="font-display text-4xl tracking-tight mb-2">Pagos</h1>
      <p className="text-white/60 mb-6">Inscripciones procesadas</p>

      <div className="grid grid-cols-3 gap-3 mb-8">
        <Card>
          <CardContent className="p-5">
            <div className="text-xs text-white/40 uppercase">Recaudado</div>
            <div className="font-display text-3xl text-gold mt-1">
              {formatCurrency(totalRecaudado)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="text-xs text-white/40 uppercase">Pozo (90%)</div>
            <div className="font-display text-3xl text-neon mt-1">
              {formatCurrency(Math.floor(totalRecaudado * 0.9))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="text-xs text-white/40 uppercase">Costos (10%)</div>
            <div className="font-display text-3xl text-white/60 mt-1">
              {formatCurrency(Math.floor(totalRecaudado * 0.1))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          {(payments ?? []).map((p: any) => (
            <div
              key={p.id}
              className="grid grid-cols-12 items-center gap-3 px-4 py-3 border-b border-white/5 last:border-0"
            >
              <div className="col-span-4 text-sm">
                <div className="font-semibold">
                  {p.users?.username ?? "Usuario"}
                </div>
                <div className="text-xs text-white/40">{p.users?.email}</div>
              </div>
              <div className="col-span-3 text-sm text-white/60">
                {formatMatchDate(p.created_at)}
              </div>
              <div className="col-span-2 text-sm">
                {formatCurrency(p.amount_cents, p.currency)}
              </div>
              <div className="col-span-3 text-right">
                <Badge
                  variant={
                    p.status === "succeeded"
                      ? "neon"
                      : p.status === "pending"
                      ? "default"
                      : "finished"
                  }
                >
                  {p.status}
                </Badge>
              </div>
            </div>
          ))}
          {(!payments || payments.length === 0) && (
            <div className="p-12 text-center text-white/40">
              Sin pagos aún.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
