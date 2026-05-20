import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Plus, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatMatchDate, STAGE_LABELS } from "@/lib/utils";

export default async function AdminMatchesPage() {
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

  const { data: matches } = await supabase
    .from("matches")
    .select("*")
    .order("match_date", { ascending: true });

  return (
    <div className="container-app">
      <Link
        href="/admin"
        className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Volver al panel
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl tracking-tight">Partidos</h1>
          <p className="text-white/60 mt-1">
            Edita resultados o cierra partidos para calcular puntos.
          </p>
        </div>
        <Link href="/admin/partidos/nuevo">
          <Button>
            <Plus className="h-4 w-4" />
            Nuevo partido
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-0">
          {(matches ?? []).map((m: any) => (
            <Link
              key={m.id}
              href={`/admin/partidos/${m.id}`}
              className="grid grid-cols-12 items-center gap-3 px-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/5 transition"
            >
              <div className="col-span-2 text-xs text-white/40 uppercase">
                {STAGE_LABELS[m.stage]}
                {m.group_name && ` G${m.group_name}`}
              </div>
              <div className="col-span-5 text-sm font-semibold flex items-center gap-2">
                <span className="truncate">{m.local_team}</span>
                <span className="text-white/40">vs</span>
                <span className="truncate">{m.away_team}</span>
              </div>
              <div className="col-span-2 text-center font-display text-lg">
                {m.local_score ?? "-"} - {m.away_score ?? "-"}
              </div>
              <div className="col-span-2 text-xs text-white/50">
                {formatMatchDate(m.match_date)}
              </div>
              <div className="col-span-1 flex justify-end gap-2">
                <Badge
                  variant={
                    m.status === "finished"
                      ? "finished"
                      : m.status === "live"
                      ? "live"
                      : "default"
                  }
                >
                  {m.status}
                </Badge>
                <Pencil className="h-3.5 w-3.5 text-white/30" />
              </div>
            </Link>
          ))}
          {(!matches || matches.length === 0) && (
            <div className="p-12 text-center text-white/50">
              No hay partidos. Crea uno para empezar.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
