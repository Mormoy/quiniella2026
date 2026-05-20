import { redirect } from "next/navigation";
import Link from "next/link";
import { Shield, Trophy, Users, CreditCard, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";

export default async function AdminHome() {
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

  // Métricas
  const [{ count: usersCount }, { count: paidCount }, { count: matchesCount }, { count: pendingPayments }] =
    await Promise.all([
      supabase.from("users").select("*", { count: "exact", head: true }),
      supabase.from("users").select("*", { count: "exact", head: true }).eq("paid", true),
      supabase.from("matches").select("*", { count: "exact", head: true }),
      supabase.from("payments").select("*", { count: "exact", head: true }).eq("status", "pending"),
    ]);

  const sections = [
    {
      title: "Partidos",
      description: "Crear, editar resultados y cerrar partidos",
      href: "/admin/partidos",
      icon: Calendar,
      stat: `${matchesCount ?? 0} partidos`,
      color: "from-gold-400/20 to-gold-600/5 border-gold/30",
    },
    {
      title: "Usuarios",
      description: "Ver perfiles y permisos",
      href: "/admin/usuarios",
      icon: Users,
      stat: `${paidCount ?? 0} / ${usersCount ?? 0} inscritos`,
      color: "from-neon-400/20 to-neon-600/5 border-neon/30",
    },
    {
      title: "Pagos",
      description: "Aprobar y monitorear inscripciones",
      href: "/admin/pagos",
      icon: CreditCard,
      stat: `${pendingPayments ?? 0} pendientes`,
      color: "from-purple-400/20 to-pink-500/5 border-purple-400/30",
    },
  ];

  return (
    <div className="container-app">
      <div className="mb-8 flex items-center gap-3">
        <Shield className="h-8 w-8 text-gold" />
        <div>
          <p className="text-sm text-gold uppercase tracking-wider">
            Panel administrativo
          </p>
          <h1 className="font-display text-4xl tracking-tight">
            Control de la Liga
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {sections.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card
              className={`bg-gradient-to-br ${s.color} hover:scale-[1.02] transition-transform cursor-pointer`}
            >
              <CardContent className="p-6">
                <s.icon className="h-8 w-8 text-white mb-4" />
                <h2 className="font-display text-2xl tracking-wide">
                  {s.title}
                </h2>
                <p className="text-sm text-white/60 mt-1">{s.description}</p>
                <p className="text-xs text-white/40 mt-4 uppercase tracking-wider">
                  {s.stat}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
