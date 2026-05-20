"use client";
import * as React from "react";
import { Loader2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

export function PayButton() {
  const [loading, setLoading] = React.useState(false);

  async function onPay() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "No se pudo crear el checkout");
      }
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Error con el pago",
        description: e.message,
      });
      setLoading(false);
    }
  }

  return (
    <Button
      onClick={onPay}
      disabled={loading}
      size="xl"
      variant="neon"
      className="w-full"
    >
      {loading ? <Loader2 className="animate-spin" /> : <CreditCard />}
      Pagar inscripción
    </Button>
  );
}
