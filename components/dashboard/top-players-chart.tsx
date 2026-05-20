"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy } from "lucide-react";

interface Player {
  user_id: string;
  username: string;
  avatar_url: string | null;
  total_points: number;
  position: number;
}

export function TopPlayersChart({ data }: { data: Player[] }) {
  const maxPoints = Math.max(...data.map((p) => p.total_points), 1);

  if (data.length === 0) {
    return (
      <div className="py-12 text-center text-white/40 text-sm">
        Sin jugadores aún.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {data.map((p, i) => (
        <div key={p.user_id} className="flex items-center gap-3">
          <div
            className={`font-display text-lg w-5 text-center ${
              i === 0
                ? "text-gold"
                : i === 1
                ? "text-white/80"
                : i === 2
                ? "text-orange-400"
                : "text-white/40"
            }`}
          >
            {i === 0 ? <Trophy className="h-4 w-4 inline" /> : i + 1}
          </div>
          <Avatar className="h-8 w-8">
            {p.avatar_url && <AvatarImage src={p.avatar_url} />}
            <AvatarFallback className="text-[10px]">
              {p.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate">{p.username}</div>
            <div className="relative h-1.5 rounded-full bg-white/5 mt-1 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-gold rounded-full"
                style={{ width: `${(p.total_points / maxPoints) * 100}%` }}
              />
            </div>
          </div>
          <div className="font-display text-base text-gold w-12 text-right">
            {p.total_points}
          </div>
        </div>
      ))}
    </div>
  );
}
