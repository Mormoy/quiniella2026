import Link from "next/link";
import { Trophy, ArrowLeft } from "lucide-react";

export function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-white/5 bg-midnight-300/70 backdrop-blur-xl sticky top-0 z-40">
        <div className="container-app flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-gold" />
            <span className="font-display text-base tracking-wider">
              QUINIELA MUNDIALERA
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm text-white/60 hover:text-white flex items-center gap-1"
          >
            <ArrowLeft className="h-4 w-4" /> Inicio
          </Link>
        </div>
      </header>

      <main className="container-app max-w-3xl py-12">
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight">
          {title}
        </h1>
        {updated && (
          <p className="text-sm text-white/40 mt-2">
            Última actualización: {updated}
          </p>
        )}
        <div className="mt-8 space-y-6 text-white/70 leading-relaxed legal-body">
          {children}
        </div>
      </main>
    </div>
  );
}
