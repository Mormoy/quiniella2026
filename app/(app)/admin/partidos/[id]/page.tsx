import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { MatchEditForm } from "@/components/admin/match-edit-form";

export default async function AdminMatchEditPage({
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
  const { data: profile } = await supabase
    .from("users")
    .select("is_admin")
    .eq("id", user.id)
    .single();
  if (!profile?.is_admin) redirect("/dashboard");

  const { data: match } = await supabase
    .from("matches")
    .select("*")
    .eq("id", id)
    .single();
  if (!match) return notFound();

  return (
    <div className="container-app max-w-2xl">
      <Link
        href="/admin/partidos"
        className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Volver
      </Link>
      <h1 className="font-display text-3xl tracking-tight mb-2">
        {match.local_team} vs {match.away_team}
      </h1>
      <p className="text-white/60 mb-8 text-sm">
        Edita el resultado y cambia el status a “finished” para calcular puntos
        automáticamente.
      </p>

      <MatchEditForm match={match} />
    </div>
  );
}
