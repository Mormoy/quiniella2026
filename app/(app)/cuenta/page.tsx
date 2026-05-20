import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default async function AccountPage() {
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

  return (
    <div className="container-app max-w-2xl">
      <div className="mb-8">
        <h1 className="font-display text-4xl tracking-tight">Mi cuenta</h1>
        <p className="text-white/60 mt-2">Tu perfil y configuración</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-5">
            <Avatar className="h-20 w-20">
              {profile?.avatar_url && <AvatarImage src={profile.avatar_url} />}
              <AvatarFallback className="text-xl">
                {profile?.username?.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="font-display text-2xl">{profile?.username}</h2>
              <p className="text-white/60 text-sm">{profile?.email}</p>
              <div className="flex gap-2 mt-2">
                {profile?.is_admin && <Badge variant="default">Admin</Badge>}
                {profile?.paid ? (
                  <Badge variant="neon">Inscrito</Badge>
                ) : (
                  <Badge variant="outline">Sin inscripción</Badge>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 text-center">
            <Stat label="Puntos" value={profile?.total_points ?? 0} color="text-gold" />
            <Stat label="Aciertos" value={profile?.correct_winners ?? 0} color="text-neon" />
            <Stat label="Exactos" value={profile?.exact_results ?? 0} color="text-purple-300" />
            <Stat label="Mejor racha" value={profile?.best_streak ?? 0} color="text-orange-300" />
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <form action="/auth/signout" method="post">
              <Button type="submit" variant="outline" className="w-full">
                <LogOut className="h-4 w-4" /> Cerrar sesión
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className={`font-display text-3xl ${color}`}>{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-white/40 mt-1">
        {label}
      </div>
    </div>
  );
}
