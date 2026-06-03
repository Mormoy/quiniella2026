import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PredictionsList } from "@/components/predictions/predictions-list";

export default async function PredictionsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("users")
    .select("paid")
    .eq("id", user.id)
    .single();

  // Acceso: liga global pagada O miembro pagado de alguna liga privada
  const { count: paidLeagues } = await supabase
    .from("league_members")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .eq("paid", true);

  if (!profile?.paid && !paidLeagues) redirect("/ligas");

  // Cargar partidos próximos y en curso
  const { data: matches } = await supabase
    .from("matches")
    .select("*")
    .in("status", ["scheduled", "live"])
    .order("match_date", { ascending: true });

  // Predicciones del usuario
  const { data: myPredictions } = await supabase
    .from("predictions")
    .select("*")
    .eq("user_id", user.id);

  const predictionMap = Object.fromEntries(
    (myPredictions ?? []).map((p) => [p.match_id, p])
  );

  return (
    <div className="container-app">
      <div className="mb-8">
        <p className="text-sm text-white/50 uppercase tracking-wider">
          Predice y suma puntos
        </p>
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          Mis Predicciones
        </h1>
        <p className="mt-2 text-white/60">
          Cada predicción se cierra 5 minutos antes del partido. Puedes editarla
          hasta entonces.
        </p>
      </div>

      <PredictionsList
        matches={matches ?? []}
        userPredictions={predictionMap}
      />
    </div>
  );
}
