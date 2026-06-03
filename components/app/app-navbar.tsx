"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Trophy, LogOut, Settings, Shield } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { User } from "@/lib/types";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Predicciones", href: "/predicciones" },
  { label: "Mis Ligas", href: "/ligas" },
  { label: "Ranking", href: "/ranking" },
];

export function AppNavbar({ profile }: { profile: User | null }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-midnight-300/80 backdrop-blur-xl">
      <div className="container-app flex h-16 items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-gold" />
          <span className="hidden sm:block font-display text-base tracking-wider">
            QUINIELA MUNDIALERA
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  active
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          {profile?.is_admin && (
            <Link
              href="/admin"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5",
                pathname.startsWith("/admin")
                  ? "bg-gold/10 text-gold border border-gold/20"
                  : "text-gold/70 hover:text-gold hover:bg-gold/5"
              )}
            >
              <Shield className="h-3.5 w-3.5" />
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gold/10 border border-gold/20">
            <Trophy className="h-3.5 w-3.5 text-gold" />
            <span className="font-display text-sm text-gold">
              {profile?.total_points ?? 0}
            </span>
          </div>

          <Link href="/cuenta">
            <Avatar className="h-9 w-9 cursor-pointer hover:ring-2 hover:ring-gold/40 transition">
              {profile?.avatar_url && (
                <AvatarImage src={profile.avatar_url} alt={profile.username} />
              )}
              <AvatarFallback>
                {profile?.username?.slice(0, 2).toUpperCase() ?? "??"}
              </AvatarFallback>
            </Avatar>
          </Link>

          <form action="/auth/signout" method="post" className="hidden sm:block">
            <Button type="submit" variant="ghost" size="icon" title="Salir">
              <LogOut className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
