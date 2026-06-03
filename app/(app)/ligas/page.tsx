import { redirect } from "next/navigation";
import Link from "next/link";
import { Users, Trophy, Lock, Globe, Crown, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LeagueActions } from "@/components/leagues/league-actions";
import { formatCurrency } from "@/lib/utils";

export default async function LeaguesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Ligas a las que pertenezco
  const { data: memberships } = await supabase
    .from("league_members")
    .select("role, paid, leagues(*)")
    .eq("user_id", user.id);

  const myLeagues = (memberships ?? [])
    .map((m: any) => ({ ...m.leagues, _role: m.role, _paid: m.paid }))
    .filter((l: any) => l && l.id);

  // Conteo de miembros por liga (pagados)
  const leagueIds = myLeagues.map((l: any) => l.id);
  const counts: Record<string, number> = {};
  if (leagueIds.length) {
    const { data: members } = await supabase
      .from("league_members")
      .select("league_id, paid")
      .in("league_id", leagueIds);
    (members ?? []).forEach((m: any) => {
      if (m.paid) counts[m.league_id] = (counts[m.league_id] ?? 0) + 1;
    });
  }

  return (
    <div className="container-app">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-sm text-white/50 uppercase tracking-wider">
            Tus grupos cerrados
          </p>
          <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
            Mis Ligas
          </h1>
          <p className="mt-2 text-white/60">
            Crea una liga privada para tu grupo, o únete con un código de
            invitación. Predices una vez y compites en todas tus ligas.
          </p>
        </div>
      </div>

      <LeagueActions />

      {/* Liga global abierta */}
      <Link href="/pago" className="block mt-6">
        <Card className="border-neon/20 bg-gradient-to-r from-neon/[0.06] to-transparent hover:border-neon/40 transition-all">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="rounded-xl bg-neon/10 border border-neon/20 p-3">
              <Globe className="h-6 w-6 text-neon" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl tracking-wide">
                Liga Global Abierta
              </h3>
              <p className="text-sm text-white/50">
                Compite contra todos los jugadores de la plataforma.
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-neon" />
          </CardContent>
        </Card>
      </Link>

      {myLeagues.length === 0 ? (
        <Card className="mt-8">
          <CardContent className="p-12 text-center">
            <Users className="h-12 w-12 text-white/30 mx-auto mb-4" />
            <h2 className="font-display text-2xl">Aún no estás en ninguna liga</h2>
            <p className="text-white/50 text-sm mt-2 max-w-md mx-auto">
              Crea una liga para los papás del colegio, tus amigos de Venezuela o
              tu grupo de siempre — o únete con el código que te compartieron.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {myLeagues.map((league: any) => (
            <Link key={league.id} href={`/ligas/${league.id}`}>
              <Card className="h-full hover:scale-[1.02] hover:border-gold/30 transition-all cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="rounded-xl bg-gold/10 border border-gold/20 p-3">
                      <Trophy className="h-6 w-6 text-gold" />
                    </div>
                    <div className="flex gap-1.5">
                      {league._role === "owner" && (
                        <Badge variant="default">
                          <Crown className="h-3 w-3 mr-1" /> Dueño
                        </Badge>
                      )}
                      {league.is_public ? (
                        <Badge variant="outline">
                          <Globe className="h-3 w-3 mr-1" /> Pública
                        </Badge>
                      ) : (
                        <Badge variant="outline">
                          <Lock className="h-3 w-3 mr-1" /> Privada
                        </Badge>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-2xl tracking-wide truncate">
                    {league.name}
                  </h3>
                  {league.description && (
                    <p className="text-sm text-white/50 mt-1 line-clamp-2">
                      {league.description}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-white/60">
                      <Users className="h-4 w-4" />
                      {counts[league.id] ?? 0} jugadores
                    </span>
                    <span className="text-gold font-semibold">
                      {league.entry_fee_cents > 0
                        ? formatCurrency(league.entry_fee_cents, league.currency)
                        : "Gratis"}
                    </span>
                  </div>

                  {!league._paid && league.entry_fee_cents > 0 && (
                    <div className="mt-3 text-xs text-orange-300 flex items-center gap-1">
                      ⚠ Inscripción pendiente
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-end text-xs text-gold">
                    Ver liga <ArrowRight className="h-3 w-3 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
