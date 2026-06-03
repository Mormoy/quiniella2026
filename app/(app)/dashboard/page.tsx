import { redirect } from "next/navigation";
import Link from "next/link";
import { Trophy, Target, Flame, Zap, ArrowRight, TrendingUp } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatMatchDate, timeUntilLock, STAGE_LABELS } from "@/lib/utils";
import { PointsEvolutionChart } from "@/components/dashboard/points-evolution-chart";
import { TopPlayersChart } from "@/components/dashboard/top-players-chart";
import { Badge } from "@/components/ui/badge";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  // Acceso: pagó la liga global O es miembro pagado de alguna liga privada
  const { count: paidLeagues } = await supabase
    .from("league_members")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .eq("paid", true);

  if (!profile?.paid && !paidLeagues) redirect("/ligas");

  // Próximos partidos
  const { data: upcoming } = await supabase
    .from("matches")
    .select("*")
    .eq("status", "scheduled")
    .order("match_date", { ascending: true })
    .limit(3);

  // Top 5 del ranking
  const { data: topPlayers } = await supabase
    .from("leaderboard")
    .select("*")
    .limit(5);

  // Mi posición
  const myPosition = topPlayers?.findIndex((p: any) => p.user_id === user.id) ?? -1;
  const myRank = myPosition >= 0 ? myPosition + 1 : "—";

  // Actividad reciente
  const { data: recent } = await supabase
    .from("predictions")
    .select("*, matches(local_team, away_team, local_score, away_score, status)")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(5);

  const hits = (recent ?? []).filter((p: any) => p.points_earned > 0).length;
  const total = recent?.length ?? 0;
  const hitRate = total > 0 ? Math.round((hits / total) * 100) : 0;

  const stats = [
    {
      label: "Puntos totales",
      value: profile?.total_points ?? 0,
      icon: Trophy,
      accent: "gold",
    },
    {
      label: "Aciertos exactos",
      value: profile?.exact_results ?? 0,
      icon: Target,
      accent: "neon",
    },
    {
      label: "Racha actual",
      value: profile?.current_streak ?? 0,
      icon: Flame,
      accent: "orange",
    },
    {
      label: "Tu posición",
      value: `#${myRank}`,
      icon: TrendingUp,
      accent: "purple",
    },
  ];

  const accents: Record<string, string> = {
    gold: "from-gold-400/20 to-gold-600/5 border-gold/30 text-gold",
    neon: "from-neon-400/20 to-neon-600/5 border-neon/30 text-neon",
    orange: "from-orange-400/20 to-red-500/5 border-orange-400/30 text-orange-300",
    purple: "from-purple-400/20 to-pink-500/5 border-purple-400/30 text-purple-300",
  };

  return (
    <div className="container-app space-y-8">
      {/* Greeting */}
      <div>
        <p className="text-sm text-white/50 uppercase tracking-wider">
          Bienvenido de vuelta
        </p>
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          {profile?.username}
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-2xl border bg-gradient-to-br ${accents[stat.accent]} backdrop-blur-xl p-5`}
          >
            <div className="flex items-center justify-between">
              <stat.icon className="h-5 w-5 opacity-80" />
            </div>
            <div className="mt-3 font-display text-3xl sm:text-4xl">
              {stat.value}
            </div>
            <div className="text-xs uppercase tracking-wider text-white/60 mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Próximos partidos */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-2xl tracking-wide">
                Próximos partidos
              </h2>
              <Link
                href="/predicciones"
                className="text-xs text-gold flex items-center gap-1 hover:underline"
              >
                Predecir todos <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {!upcoming?.length && (
              <div className="text-center py-12 text-white/40">
                <Zap className="h-10 w-10 mx-auto mb-2 opacity-30" />
                Aún no hay partidos programados.
              </div>
            )}

            <div className="space-y-3">
              {upcoming?.map((m: any) => {
                const lock = timeUntilLock(m.match_date);
                return (
                  <Link
                    key={m.id}
                    href={`/predicciones#match-${m.id}`}
                    className="block glass rounded-xl p-4 hover:border-gold/30 transition-all group"
                  >
                    <div className="flex items-center justify-between text-xs text-white/40 mb-2">
                      <span className="uppercase tracking-wider">
                        {STAGE_LABELS[m.stage]} {m.group_name && `· Grupo ${m.group_name}`}
                      </span>
                      <Badge variant={lock.locked ? "finished" : "neon"}>
                        {lock.locked ? "Cerrado" : `Cierra en ${lock.text}`}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <TeamLabel name={m.local_team} flag={m.local_flag} />
                      </div>
                      <div className="font-display text-xl text-white/50">vs</div>
                      <div className="flex items-center gap-3 flex-1 justify-end">
                        <TeamLabel name={m.away_team} flag={m.away_flag} right />
                      </div>
                    </div>
                    <div className="text-xs text-white/40 mt-2">
                      {formatMatchDate(m.match_date)} · {m.venue}
                    </div>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top players */}
        <Card>
          <CardContent className="p-6">
            <h2 className="font-display text-2xl tracking-wide mb-5">
              Top jugadores
            </h2>
            <TopPlayersChart data={topPlayers ?? []} />
            <Link
              href="/ranking"
              className="mt-4 text-xs text-gold flex items-center justify-center gap-1 hover:underline"
            >
              Ver ranking completo <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Evolución y stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <h2 className="font-display text-2xl tracking-wide mb-5">
              Evolución de puntos
            </h2>
            <PointsEvolutionChart userId={user.id} />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="font-display text-2xl tracking-wide mb-5">
              Tu desempeño
            </h2>
            <div className="space-y-4">
              <StatRow
                label="Mejor racha"
                value={profile?.best_streak ?? 0}
                color="text-orange-300"
              />
              <StatRow
                label="% de aciertos"
                value={`${hitRate}%`}
                color="text-neon"
              />
              <StatRow
                label="Aciertos ganador"
                value={profile?.correct_winners ?? 0}
                color="text-gold"
              />
              <StatRow
                label="Resultados exactos"
                value={profile?.exact_results ?? 0}
                color="text-purple-300"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function TeamLabel({
  name,
  flag,
  right = false,
}: {
  name: string;
  flag: string | null;
  right?: boolean;
}) {
  return (
    <div className={`flex items-center gap-2 ${right ? "flex-row-reverse" : ""}`}>
      {flag && (
        <img
          src={`https://flagcdn.com/w40/${flag}.png`}
          alt={name}
          className="h-5 w-7 object-cover rounded-sm"
        />
      )}
      <span className="font-semibold text-sm truncate">{name}</span>
    </div>
  );
}

function StatRow({
  label,
  value,
  color,
}: {
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-white/60">{label}</span>
      <span className={`font-display text-xl ${color}`}>{value}</span>
    </div>
  );
}
