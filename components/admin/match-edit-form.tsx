"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save, RefreshCcw } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import type { Match } from "@/lib/types";

export function MatchEditForm({ match }: { match: Match }) {
  const router = useRouter();
  const [saving, setSaving] = React.useState(false);
  const [recalculating, setRecalculating] = React.useState(false);
  const [form, setForm] = React.useState({
    local_team: match.local_team,
    away_team: match.away_team,
    local_score: match.local_score ?? "",
    away_score: match.away_score ?? "",
    status: match.status,
    venue: match.venue ?? "",
    match_date: match.match_date.slice(0, 16),
    points_multiplier: match.points_multiplier,
  });

  async function save() {
    setSaving(true);
    const supabase = createClient();
    const payload: any = {
      local_team: form.local_team,
      away_team: form.away_team,
      local_score: form.local_score === "" ? null : Number(form.local_score),
      away_score: form.away_score === "" ? null : Number(form.away_score),
      status: form.status,
      venue: form.venue || null,
      match_date: new Date(form.match_date).toISOString(),
      points_multiplier: form.points_multiplier,
    };
    const { error } = await supabase
      .from("matches")
      .update(payload)
      .eq("id", match.id);

    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } else {
      toast({
        variant: "success",
        title: "Partido actualizado",
        description:
          form.status === "finished"
            ? "Los puntos se calcularon automáticamente."
            : "Cambios guardados.",
      });
      router.refresh();
    }
    setSaving(false);
  }

  async function recalculate() {
    setRecalculating(true);
    const supabase = createClient();
    const { error } = await supabase.rpc("recalculate_match_points", {
      p_match_id: match.id,
    });
    if (error) {
      toast({
        variant: "destructive",
        title: "Error al recalcular",
        description: error.message,
      });
    } else {
      toast({
        variant: "success",
        title: "Puntos recalculados",
      });
      router.refresh();
    }
    setRecalculating(false);
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Equipo Local</Label>
            <Input
              value={form.local_team}
              onChange={(e) => setForm({ ...form, local_team: e.target.value })}
            />
          </div>
          <div>
            <Label>Equipo Visitante</Label>
            <Input
              value={form.away_team}
              onChange={(e) => setForm({ ...form, away_team: e.target.value })}
            />
          </div>
          <div>
            <Label>Goles Local</Label>
            <Input
              type="number"
              min={0}
              value={form.local_score}
              onChange={(e) =>
                setForm({ ...form, local_score: e.target.value as any })
              }
            />
          </div>
          <div>
            <Label>Goles Visitante</Label>
            <Input
              type="number"
              min={0}
              value={form.away_score}
              onChange={(e) =>
                setForm({ ...form, away_score: e.target.value as any })
              }
            />
          </div>
          <div>
            <Label>Fecha y hora</Label>
            <Input
              type="datetime-local"
              value={form.match_date}
              onChange={(e) => setForm({ ...form, match_date: e.target.value })}
            />
          </div>
          <div>
            <Label>Sede</Label>
            <Input
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
            />
          </div>
          <div>
            <Label>Status</Label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as any })
              }
              className="flex h-11 w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/60"
            >
              <option value="scheduled">Programado</option>
              <option value="live">En vivo</option>
              <option value="finished">Finalizado</option>
              <option value="cancelled">Cancelado</option>
            </select>
          </div>
          <div>
            <Label>Multiplicador puntos</Label>
            <Input
              type="number"
              step={0.5}
              min={1}
              max={3}
              value={form.points_multiplier}
              onChange={(e) =>
                setForm({
                  ...form,
                  points_multiplier: parseFloat(e.target.value),
                })
              }
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
          <Button onClick={save} disabled={saving} className="flex-1">
            {saving ? <Loader2 className="animate-spin" /> : <Save />}
            Guardar cambios
          </Button>
          <Button
            onClick={recalculate}
            disabled={recalculating}
            variant="outline"
            className="flex-1"
          >
            {recalculating ? <Loader2 className="animate-spin" /> : <RefreshCcw />}
            Recalcular puntos
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
