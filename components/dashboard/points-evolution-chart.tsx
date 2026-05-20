"use client";
import * as React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { createClient } from "@/lib/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

type Point = { date: string; points: number };

export function PointsEvolutionChart({ userId }: { userId: string }) {
  const [data, setData] = React.useState<Point[] | null>(null);

  React.useEffect(() => {
    let active = true;
    (async () => {
      const supabase = createClient();
      const { data: preds } = await supabase
        .from("predictions")
        .select("points_earned, matches!inner(match_date, status)")
        .eq("user_id", userId)
        .eq("matches.status", "finished");

      // Ordenar por fecha en cliente
      const sorted = (preds ?? []).slice().sort((a: any, b: any) => {
        return (
          new Date(a.matches.match_date).getTime() -
          new Date(b.matches.match_date).getTime()
        );
      });

      const points: Point[] = [];
      let acc = 0;
      sorted.forEach((p: any) => {
        acc += p.points_earned;
        const d = new Date(p.matches.match_date);
        points.push({
          date: `${d.getUTCDate()}/${d.getUTCMonth() + 1}`,
          points: acc,
        });
      });

      if (active) setData(points);
    })();
    return () => {
      active = false;
    };
  }, [userId]);

  if (data === null) return <Skeleton className="h-64 w-full" />;

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-white/40 text-sm">
        Aún no hay puntos para graficar. ¡Empieza prediciendo!
      </div>
    );
  }

  return (
    <div className="h-64 -mx-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="pts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFD93D" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#FFD93D" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="date"
            stroke="rgba(255,255,255,0.3)"
            fontSize={11}
            tickLine={false}
          />
          <YAxis
            stroke="rgba(255,255,255,0.3)"
            fontSize={11}
            tickLine={false}
            width={32}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(15,26,45,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12,
              color: "white",
              fontSize: 12,
            }}
            labelStyle={{ color: "rgba(255,255,255,0.5)" }}
          />
          <Area
            type="monotone"
            dataKey="points"
            stroke="#FFD93D"
            strokeWidth={2.5}
            fill="url(#pts)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
