import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default async function AdminUsersPage() {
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

  const { data: users } = await supabase
    .from("users")
    .select("*")
    .order("total_points", { ascending: false });

  return (
    <div className="container-app">
      <Link
        href="/admin"
        className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Volver al panel
      </Link>
      <h1 className="font-display text-4xl tracking-tight mb-2">Usuarios</h1>
      <p className="text-white/60 mb-8">
        {users?.length ?? 0} jugadores registrados
      </p>

      <Card>
        <CardContent className="p-0">
          {(users ?? []).map((u: any) => (
            <div
              key={u.id}
              className="grid grid-cols-12 items-center gap-3 px-4 py-3 border-b border-white/5 last:border-0"
            >
              <div className="col-span-6 sm:col-span-5 flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  {u.avatar_url && <AvatarImage src={u.avatar_url} />}
                  <AvatarFallback>
                    {u.username.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-sm">{u.username}</div>
                  <div className="text-xs text-white/40 truncate">{u.email}</div>
                </div>
              </div>
              <div className="col-span-3 sm:col-span-2 flex gap-1 flex-wrap">
                {u.is_admin && <Badge variant="default">admin</Badge>}
                {u.paid ? (
                  <Badge variant="neon">pagado</Badge>
                ) : (
                  <Badge variant="outline">pendiente</Badge>
                )}
              </div>
              <div className="col-span-3 sm:col-span-2 text-right text-sm text-white/60">
                {u.exact_results} exactos
              </div>
              <div className="hidden sm:block col-span-3 text-right">
                <span className="font-display text-xl text-gold">
                  {u.total_points}
                </span>
                <span className="text-xs text-white/40 ml-1">pts</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
