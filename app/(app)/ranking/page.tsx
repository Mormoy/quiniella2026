import { redirect } from "next/navigation";
import { Trophy, Flame, Target, TrendingUp } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default async function RankingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: leaders } = await supabase
    .from("leaderboard")
    .select("*")
    .limit(100);

  const top3 = (leaders ?? []).slice(0, 3);
  const rest = (leaders ?? []).slice(3);

  return (
    <div className="container-app">
      <div className="mb-8">
        <p className="text-sm text-white/50 uppercase tracking-wider">
          La tabla en vivo
        </p>
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          Ranking de la Liga
        </h1>
      </div>

      {/* Podio */}
      {top3.length > 0 && (
        <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-12 items-end">
          <Podium player={top3[1]} place={2} />
          <Podium player={top3[0]} place={1} />
          <Podium player={top3[2]} place={3} />
        </div>
      )}

      {/* Resto */}
      <Card>
        <CardContent className="p-0">
          {/* Header */}
          <div className="hidden sm:grid grid-cols-12 gap-3 px-6 py-3 border-b border-white/10 text-xs uppercase tracking-wider text-white/40 font-semibold">
            <div className="col-span-1">#</div>
            <div className="col-span-5">Jugador</div>
            <div className="col-span-2 text-center">Exactos</div>
            <div className="col-span-2 text-center">Racha</div>
            <div className="col-span-2 text-right">Puntos</div>
          </div>

          {(leaders ?? []).map((p: any, i: number) => {
            const isMe = p.user_id === user.id;
            return (
              <div
                key={p.user_id}
                className={`grid grid-cols-12 gap-3 items-center px-4 sm:px-6 py-3 sm:py-4 border-b border-white/5 last:border-0 transition ${
                  isMe ? "bg-gold/5 ring-1 ring-gold/20" : "hover:bg-white/[0.02]"
                }`}
              >
                <div className="col-span-2 sm:col-span-1 font-display text-xl text-white/60">
                  {i + 1}
                </div>
                <div className="col-span-7 sm:col-span-5 flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    {p.avatar_url && <AvatarImage src={p.avatar_url} />}
                    <AvatarFallback className="text-xs">
                      {p.username.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm truncate">
                      {p.username}
                      {isMe && (
                        <Badge variant="default" className="ml-2 text-[9px]">
                          TÚ
                        </Badge>
                      )}
                    </div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider">
                      {p.total_hits}/{p.total_predictions} aciertos
                    </div>
                  </div>
                </div>
                <div className="hidden sm:flex col-span-2 justify-center items-center gap-1 text-sm text-purple-300">
                  <Target className="h-3.5 w-3.5" />
                  {p.exact_results}
                </div>
                <div className="hidden sm:flex col-span-2 justify-center items-center gap-1 text-sm text-orange-300">
                  <Flame className="h-3.5 w-3.5" />
                  {p.current_streak}
                </div>
                <div className="col-span-3 sm:col-span-2 text-right">
                  <span className="font-display text-xl sm:text-2xl text-gradient-gold">
                    {p.total_points}
                  </span>
                  <span className="text-[10px] text-white/40 ml-1 hidden sm:inline">
                    pts
                  </span>
                </div>
              </div>
            );
          })}

          {(!leaders || leaders.length === 0) && (
            <div className="py-12 text-center text-white/40 text-sm">
              <TrendingUp className="h-10 w-10 mx-auto mb-2 opacity-30" />
              Aún no hay jugadores en el ranking.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Podium({ player, place }: { player: any; place: 1 | 2 | 3 }) {
  if (!player) return <div />;

  const config = {
    1: {
      height: "h-44",
      bg: "from-gold-400/30 to-gold-600/10 border-gold/40",
      text: "text-gold",
      icon: "🥇",
    },
    2: {
      height: "h-36",
      bg: "from-slate-300/30 to-slate-500/10 border-slate-300/30",
      text: "text-slate-200",
      icon: "🥈",
    },
    3: {
      height: "h-32",
      bg: "from-orange-400/30 to-amber-500/10 border-orange-400/30",
      text: "text-orange-300",
      icon: "🥉",
    },
  };
  const c = config[place];

  return (
    <div className="flex flex-col items-center">
      <div className="text-3xl sm:text-5xl mb-2">{c.icon}</div>
      <Avatar className="h-14 w-14 sm:h-20 sm:w-20 mb-3 ring-2 ring-current">
        {player.avatar_url && <AvatarImage src={player.avatar_url} />}
        <AvatarFallback>
          {player.username.slice(0, 2).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="text-center min-w-0 w-full">
        <div className="font-semibold text-sm truncate">{player.username}</div>
        <div className={`font-display text-2xl sm:text-3xl ${c.text}`}>
          {player.total_points}
        </div>
        <div className="text-[10px] uppercase tracking-wider text-white/40">
          puntos
        </div>
      </div>
      <div
        className={`mt-3 w-full ${c.height} rounded-t-xl bg-gradient-to-b ${c.bg} border-t border-x backdrop-blur-xl flex items-start justify-center pt-3`}
      >
        <span className={`font-display text-4xl sm:text-6xl ${c.text}`}>
          {place}
        </span>
      </div>
    </div>
  );
}
