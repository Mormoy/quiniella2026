"use client";
import * as React from "react";
import { Lock, Save, Loader2, Check, Clock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import { formatMatchDate, timeUntilLock, STAGE_LABELS } from "@/lib/utils";
import type { Match, Prediction } from "@/lib/types";

interface Props {
  match: Match;
  existing?: Prediction;
}

export function MatchPredictionCard({ match, existing }: Props) {
  const [local, setLocal] = React.useState(existing?.predicted_local ?? 0);
  const [away, setAway] = React.useState(existing?.predicted_away ?? 0);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(!!existing);
  const [lock, setLock] = React.useState(() => timeUntilLock(match.match_date));

  // Actualizar contador cada minuto
  React.useEffect(() => {
    const id = setInterval(() => {
      setLock(timeUntilLock(match.match_date));
    }, 30000);
    return () => clearInterval(id);
  }, [match.match_date]);

  const isMultiplier = match.points_multiplier > 1;
  const isDirty =
    !existing ||
    existing.predicted_local !== local ||
    existing.predicted_away !== away;

  async function onSave() {
    if (lock.locked) {
      toast({
        variant: "destructive",
        title: "Predicción cerrada",
        description: "El partido empieza en menos de 5 minutos.",
      });
      return;
    }
    setSaving(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setSaving(false);
      return;
    }

    const { error } = await supabase
      .from("predictions")
      .upsert(
        {
          user_id: user.id,
          match_id: match.id,
          predicted_local: local,
          predicted_away: away,
        },
        { onConflict: "user_id,match_id" }
      );

    if (error) {
      toast({
        variant: "destructive",
        title: "Error al guardar",
        description: error.message,
      });
      setSaving(false);
      return;
    }

    toast({
      variant: "success",
      title: "¡Predicción guardada!",
      description: `${match.local_team} ${local} - ${away} ${match.away_team}`,
    });
    setSaved(true);
    setSaving(false);
  }

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-xs text-white/40 uppercase tracking-wider">
            {STAGE_LABELS[match.stage]}
            {match.group_name && ` · G${match.group_name}`}
            {isMultiplier && (
              <Badge variant="default" className="ml-1">
                x{match.points_multiplier}
              </Badge>
            )}
          </div>
          {lock.locked ? (
            <Badge variant="finished">
              <Lock className="h-3 w-3 mr-1" /> Cerrado
            </Badge>
          ) : (
            <Badge variant="neon">
              <Clock className="h-3 w-3 mr-1" /> {lock.text}
            </Badge>
          )}
        </div>

        {/* Teams + score inputs */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Local */}
          <div className="flex flex-col items-center gap-2">
            {match.local_flag && (
              <img
                src={`https://flagcdn.com/w80/${match.local_flag}.png`}
                alt={match.local_team}
                className="h-10 w-14 object-cover rounded shadow"
              />
            )}
            <div className="text-sm font-semibold text-center">
              {match.local_team}
            </div>
            <ScoreInput value={local} onChange={setLocal} disabled={lock.locked} />
          </div>

          <div className="font-display text-2xl text-white/40">VS</div>

          {/* Away */}
          <div className="flex flex-col items-center gap-2">
            {match.away_flag && (
              <img
                src={`https://flagcdn.com/w80/${match.away_flag}.png`}
                alt={match.away_team}
                className="h-10 w-14 object-cover rounded shadow"
              />
            )}
            <div className="text-sm font-semibold text-center">
              {match.away_team}
            </div>
            <ScoreInput value={away} onChange={setAway} disabled={lock.locked} />
          </div>
        </div>

        {/* Date + venue */}
        <div className="mt-4 text-xs text-white/40 text-center">
          {formatMatchDate(match.match_date)}
          {match.venue && ` · ${match.venue}`}
        </div>

        {/* Save button */}
        <div className="mt-4">
          <Button
            onClick={onSave}
            disabled={lock.locked || saving || !isDirty}
            variant={isDirty ? "default" : "outline"}
            className="w-full"
            size="sm"
          >
            {saving ? (
              <Loader2 className="animate-spin" />
            ) : saved && !isDirty ? (
              <Check className="h-4 w-4" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saved && !isDirty
              ? "Predicción guardada"
              : existing
              ? "Actualizar predicción"
              : "Guardar predicción"}
          </Button>
        </div>

        {existing && existing.points_earned > 0 && (
          <div className="mt-3 text-center text-xs text-gold">
            🏆 Ganaste {existing.points_earned} puntos en este partido
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ScoreInput({
  value,
  onChange,
  disabled,
}: {
  value: number;
  onChange: (n: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        disabled={disabled || value <= 0}
        onClick={() => onChange(Math.max(0, value - 1))}
        className="h-9 w-9 rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 disabled:opacity-30 transition"
      >
        −
      </button>
      <div className="w-12 h-11 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center font-display text-2xl text-gold">
        {value}
      </div>
      <button
        type="button"
        disabled={disabled || value >= 20}
        onClick={() => onChange(Math.min(20, value + 1))}
        className="h-9 w-9 rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 disabled:opacity-30 transition"
      >
        +
      </button>
    </div>
  );
}
