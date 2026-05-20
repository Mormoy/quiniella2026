import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { MatchCreateForm } from "@/components/admin/match-create-form";

export default async function NewMatchPage() {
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

  return (
    <div className="container-app max-w-2xl">
      <Link
        href="/admin/partidos"
        className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Volver
      </Link>
      <h1 className="font-display text-3xl tracking-tight mb-2">
        Nuevo partido
      </h1>
      <p className="text-white/60 mb-8 text-sm">
        Programa un nuevo encuentro del Mundial.
      </p>

      <MatchCreateForm />
    </div>
  );
}
