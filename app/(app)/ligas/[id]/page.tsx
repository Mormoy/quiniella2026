import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Trophy,
  Flame,
  Target,
  Crown,
  Lock,
  Globe,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { calcPot, calcPrizes } from "@/lib/leagues";
import { InviteCode } from "@/components/leagues/invite-code";
import { LeagueJoinPay } from "@/components/leagues/league-join-pay";

export default async function LeagueDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: league } = await supabase
    .from("leagues")
    .select("*")
    .eq("id", id)
    .single();
  if (!league) return notFound();

  // ¿Soy miembro? ¿Pagué?
  const { data: myMembership } = await supabase
    .from("league_members")
    .select("*")
    .eq("league_id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  const isOwner = league.owner_id === user.id;
  const isMember = !!myMembership;
  const hasPaid = myMembership?.paid ?? false;

  // Ranking de la liga (miembros pagados, por puntaje global)
  const { data: leaderboard } = await supabase.rpc("league_leaderboard", {
    p_league_id: id,
  });

  const paidCount = leaderboard?.length ?? 0;
  const { totalCents, distributableCents } = calcPot(
    paidCount,
    league.entry_fee_cents
  );
  const prizes = calcPrizes(distributableCents, league.prize_split);

  return (
    <div className="container-app">
      <Link
        href="/ligas"
        className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Mis ligas
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {league.is_public ? (
              <Badge variant="outline">
                <Globe className="h-3 w-3 mr-1" /> Pública
              </Badge>
            ) : (
              <Badge variant="outline">
                <Lock className="h-3 w-3 mr-1" /> Privada
              </Badge>
            )}
            {isOwner && (
              <Badge variant="default">
                <Crown className="h-3 w-3 mr-1" /> Eres el dueño
              </Badge>
            )}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
            {league.name}
          </h1>
          {league.description && (
            <p className="mt-2 text-white/60">{league.description}</p>
          )}
        </div>
      </div>

      {/* Stats del pozo */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Users}
          label="Jugadores"
          value={`${paidCount}`}
          accent="neon"
        />
        <StatCard
          icon={Trophy}
          label="Pozo total"
          value={
            league.entry_fee_cents > 0
              ? formatCurrency(totalCents, league.currency)
              : "Gratis"
          }
          accent="gold"
        />
        <StatCard
          icon={Crown}
          label="🥇 Premio 1°"
          value={
            league.entry_fee_cents > 0
              ? formatCurrency(prizes.first, league.currency)
              : "—"
          }
          accent="gold"
        />
        <StatCard
          icon={Target}
          label="Inscripción"
          value={
            league.entry_fee_cents > 0
              ? formatCurrency(league.entry_fee_cents, league.currency)
              : "Gratis"
          }
          accent="purple"
        />
      </div>

      {/* Invite + Join/Pay */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <LeagueJoinPay
            leagueId={league.id}
            isMember={isMember}
            hasPaid={hasPaid}
            isFree={league.entry_fee_cents === 0}
            entryFeeLabel={formatCurrency(
              league.entry_fee_cents,
              league.currency
            )}
          />
        </div>
        <InviteCode code={league.invite_code} leagueName={league.name} />
      </div>

      {/* Ranking */}
      <Card>
        <CardContent className="p-0">
          <div className="p-6 pb-3">
            <h2 className="font-display text-2xl tracking-wide">
              Ranking de la liga
            </h2>
            <p className="text-sm text-white/50">
              Solo los miembros con inscripción pagada aparecen aquí.
            </p>
          </div>

          <div className="hidden sm:grid grid-cols-12 gap-3 px-6 py-3 border-y border-white/10 text-xs uppercase tracking-wider text-white/40 font-semibold">
            <div className="col-span-1">#</div>
            <div className="col-span-5">Jugador</div>
            <div className="col-span-2 text-center">Exactos</div>
            <div className="col-span-2 text-center">Racha</div>
            <div className="col-span-2 text-right">Puntos</div>
          </div>

          {(leaderboard ?? []).map((p: any, i: number) => {
            const isMe = p.user_id === user.id;
            return (
              <div
                key={p.user_id}
                className={`grid grid-cols-12 gap-3 items-center px-4 sm:px-6 py-3 border-b border-white/5 last:border-0 ${
                  isMe ? "bg-gold/5 ring-1 ring-gold/20" : ""
                }`}
              >
                <div className="col-span-2 sm:col-span-1 font-display text-xl text-white/60">
                  {i === 0 ? <Trophy className="h-5 w-5 text-gold" /> : i + 1}
                </div>
                <div className="col-span-7 sm:col-span-5 flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    {p.avatar_url && <AvatarImage src={p.avatar_url} />}
                    <AvatarFallback className="text-xs">
                      {p.username.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="font-semibold text-sm truncate">
                    {p.username}
                    {isMe && (
                      <Badge variant="default" className="ml-2 text-[9px]">
                        TÚ
                      </Badge>
                    )}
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
                  <span className="font-display text-xl text-gradient-gold">
                    {p.total_points}
                  </span>
                </div>
              </div>
            );
          })}

          {(!leaderboard || leaderboard.length === 0) && (
            <div className="p-12 text-center text-white/40 text-sm">
              <Users className="h-10 w-10 mx-auto mb-2 opacity-30" />
              Todavía no hay jugadores inscritos. Comparte el código de
              invitación para que tu grupo se sume.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: any;
  label: string;
  value: string;
  accent: string;
}) {
  const accents: Record<string, string> = {
    gold: "from-gold-400/20 to-gold-600/5 border-gold/30 text-gold",
    neon: "from-neon-400/20 to-neon-600/5 border-neon/30 text-neon",
    purple: "from-purple-400/20 to-pink-500/5 border-purple-400/30 text-purple-300",
  };
  return (
    <div
      className={`rounded-2xl border bg-gradient-to-br ${accents[accent]} backdrop-blur-xl p-5`}
    >
      <Icon className="h-5 w-5 opacity-80" />
      <div className="mt-3 font-display text-2xl sm:text-3xl">{value}</div>
      <div className="text-xs uppercase tracking-wider text-white/60 mt-1">
        {label}
      </div>
    </div>
  );
}
