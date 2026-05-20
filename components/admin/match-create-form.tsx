"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";

export function MatchCreateForm() {
  const router = useRouter();
  const [saving, setSaving] = React.useState(false);
  const [form, setForm] = React.useState({
    stage: "group",
    group_name: "A",
    local_team: "",
    local_flag: "",
    away_team: "",
    away_flag: "",
    venue: "",
    match_date: "",
    points_multiplier: 1.0,
  });

  async function save() {
    if (!form.local_team || !form.away_team || !form.match_date) {
      toast({
        variant: "destructive",
        title: "Faltan datos",
        description: "Llena equipos y fecha",
      });
      return;
    }
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase.from("matches").insert({
      stage: form.stage,
      group_name: form.group_name || null,
      local_team: form.local_team,
      local_flag: form.local_flag || null,
      away_team: form.away_team,
      away_flag: form.away_flag || null,
      venue: form.venue || null,
      match_date: new Date(form.match_date).toISOString(),
      points_multiplier: form.points_multiplier,
    });
    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
      setSaving(false);
    } else {
      toast({ variant: "success", title: "Partido creado" });
      router.push("/admin/partidos");
      router.refresh();
    }
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Fase</Label>
            <select
              value={form.stage}
              onChange={(e) => setForm({ ...form, stage: e.target.value })}
              className="flex h-11 w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 text-sm focus:outline-none focus:ring-2 focus:ring-gold/60"
            >
              <option value="group">Grupos</option>
              <option value="round_of_16">Octavos</option>
              <option value="quarter_final">Cuartos</option>
              <option value="semi_final">Semifinal</option>
              <option value="third_place">Tercer Lugar</option>
              <option value="final">Final</option>
            </select>
          </div>
          <div>
            <Label>Grupo (si aplica)</Label>
            <Input
              value={form.group_name}
              onChange={(e) => setForm({ ...form, group_name: e.target.value })}
              placeholder="A"
              maxLength={2}
            />
          </div>
          <div>
            <Label>Equipo Local</Label>
            <Input
              value={form.local_team}
              onChange={(e) => setForm({ ...form, local_team: e.target.value })}
              placeholder="México"
            />
          </div>
          <div>
            <Label>Código bandera local</Label>
            <Input
              value={form.local_flag}
              onChange={(e) => setForm({ ...form, local_flag: e.target.value })}
              placeholder="mx"
            />
          </div>
          <div>
            <Label>Equipo Visitante</Label>
            <Input
              value={form.away_team}
              onChange={(e) => setForm({ ...form, away_team: e.target.value })}
              placeholder="Canadá"
            />
          </div>
          <div>
            <Label>Código bandera visitante</Label>
            <Input
              value={form.away_flag}
              onChange={(e) => setForm({ ...form, away_flag: e.target.value })}
              placeholder="ca"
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
              placeholder="Estadio Azteca"
            />
          </div>
          <div>
            <Label>Multiplicador (semi/final = 2)</Label>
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

        <Button onClick={save} disabled={saving} className="w-full" size="lg">
          {saving ? <Loader2 className="animate-spin" /> : <Plus />}
          Crear partido
        </Button>
        <p className="text-xs text-white/40 text-center">
          Códigos de bandera ISO 3166-1 alpha-2: mx, ar, br, us, gb-eng, gb-sct...
        </p>
      </CardContent>
    </Card>
  );
}
