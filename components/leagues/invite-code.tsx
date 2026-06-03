"use client";
import * as React from "react";
import { Copy, Check, Share2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

export function InviteCode({
  code,
  leagueName,
}: {
  code: string;
  leagueName: string;
}) {
  const [copied, setCopied] = React.useState(false);

  function copy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast({ variant: "success", title: "Código copiado" });
    setTimeout(() => setCopied(false), 2000);
  }

  function share() {
    const url = typeof window !== "undefined" ? window.location.origin : "";
    const text = `¡Únete a "${leagueName}" en la Quiniela Mundialera! 🏆⚽\n\nUsa el código: ${code}\n${url}/ligas`;
    if (navigator.share) {
      navigator.share({ title: leagueName, text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      toast({ variant: "success", title: "Invitación copiada" });
    }
  }

  return (
    <Card className="border-gold/20">
      <CardContent className="p-6">
        <div className="text-xs uppercase tracking-wider text-white/40 mb-2">
          Código de invitación
        </div>
        <div className="font-display text-4xl tracking-[0.3em] text-gradient-gold text-center py-3">
          {code}
        </div>
        <div className="flex gap-2 mt-3">
          <Button variant="outline" size="sm" className="flex-1" onClick={copy}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            Copiar
          </Button>
          <Button size="sm" className="flex-1" onClick={share}>
            <Share2 className="h-4 w-4" />
            Compartir
          </Button>
        </div>
        <p className="text-[11px] text-white/40 mt-3 text-center">
          Comparte este código con tu grupo para que se unan.
        </p>
      </CardContent>
    </Card>
  );
}
