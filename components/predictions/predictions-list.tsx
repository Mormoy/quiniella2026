"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import type { Match, Prediction } from "@/lib/types";
import { MatchPredictionCard } from "./match-prediction-card";
import { formatMatchDate } from "@/lib/utils";

interface Props {
  matches: Match[];
  userPredictions: Record<string, Prediction>;
}

export function PredictionsList({ matches, userPredictions }: Props) {
  // Agrupar por fecha (día)
  const groups = React.useMemo(() => {
    const map = new Map<string, Match[]>();
    for (const m of matches) {
      const d = new Date(m.match_date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(m);
    }
    return Array.from(map.entries());
  }, [matches]);

  if (matches.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <Calendar className="h-12 w-12 text-white/30 mx-auto mb-4" />
        <h2 className="font-display text-2xl">Sin partidos próximos</h2>
        <p className="text-white/50 text-sm mt-2">
          Cuando se carguen partidos verás aquí los próximos para predecir.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {groups.map(([date, ms]) => (
        <div key={date}>
          <h2 className="font-display text-lg uppercase tracking-wider text-gold mb-4 flex items-center gap-2">
            <span className="h-px flex-1 bg-gold/20" />
            {formatMatchDate(ms[0].match_date).split(",")[0]}
            <span className="h-px flex-1 bg-gold/20" />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ms.map((m, i) => (
              <motion.div
                key={m.id}
                id={`match-${m.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <MatchPredictionCard
                  match={m}
                  existing={userPredictions[m.id]}
                />
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
