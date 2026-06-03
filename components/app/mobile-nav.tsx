"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Target, Users, BarChart3, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Inicio", href: "/dashboard", icon: Home },
  { label: "Predecir", href: "/predicciones", icon: Target },
  { label: "Ligas", href: "/ligas", icon: Users },
  { label: "Ranking", href: "/ranking", icon: BarChart3 },
];

export function MobileNav({ isAdmin }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const list = isAdmin
    ? [...items, { label: "Admin", href: "/admin", icon: Shield }]
    : items;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-white/10 bg-midnight-300/95 backdrop-blur-xl">
      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${list.length}, minmax(0, 1fr))` }}
      >
        {list.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 py-3 transition-all",
                active ? "text-gold" : "text-white/50 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
