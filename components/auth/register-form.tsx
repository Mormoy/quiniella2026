"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { GoogleButton } from "./google-button";

export function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const username = formData.get("username") as string;

    if (username.length < 3 || username.length > 24) {
      toast({
        variant: "destructive",
        title: "Username inválido",
        description: "Debe tener entre 3 y 24 caracteres",
      });
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      toast({
        variant: "destructive",
        title: "Error al registrarte",
        description: error.message,
      });
      setLoading(false);
      return;
    }

    if (data.session) {
      toast({
        variant: "success",
        title: "¡Bienvenido a la liga!",
        description: "Ahora completa tu inscripción",
      });
      router.push("/pago");
      router.refresh();
    } else {
      toast({
        variant: "success",
        title: "Revisa tu email",
        description: "Te enviamos un enlace para confirmar tu cuenta",
      });
      setLoading(false);
    }
  }

  return (
    <div className="mt-8 space-y-4">
      <GoogleButton next="/pago" />

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-white/10" />
        </div>
        <div className="relative flex justify-center text-xs uppercase tracking-wider">
          <span className="bg-midnight-200 px-3 text-white/40">o con email</span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            name="username"
            type="text"
            placeholder="el_capitan10"
            minLength={3}
            maxLength={24}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="tu@email.com"
            required
            autoComplete="email"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            minLength={8}
            required
            autoComplete="new-password"
          />
        </div>
        <Button
          type="submit"
          variant="neon"
          className="w-full"
          size="lg"
          disabled={loading}
        >
          {loading && <Loader2 className="animate-spin" />}
          Crear cuenta y continuar
        </Button>
        <p className="text-[11px] text-center text-white/40">
          Al continuar aceptas nuestros Términos y Política de Privacidad.
        </p>
      </form>
    </div>
  );
}
