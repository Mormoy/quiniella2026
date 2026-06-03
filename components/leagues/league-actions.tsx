"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, LogIn, Loader2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { DEFAULT_PRIZE_SPLIT, validatePrizeSplit } from "@/lib/leagues";

export function LeagueActions() {
  const [openCreate, setOpenCreate] = React.useState(false);
  const [openJoin, setOpenJoin] = React.useState(false);

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button size="lg" onClick={() => setOpenCreate(true)}>
          <Plus /> Crear liga
        </Button>
        <Button size="lg" variant="outline" onClick={() => setOpenJoin(true)}>
          <LogIn /> Unirme con código
        </Button>
      </div>

      {openCreate && <CreateLeagueDialog onClose={() => setOpenCreate(false)} />}
      {openJoin && <JoinLeagueDialog onClose={() => setOpenJoin(false)} />}
    </>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md glass-strong rounded-2xl p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-white/50 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
        <h2 className="font-display text-2xl tracking-wide mb-5">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function CreateLeagueDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    description: "",
    entry_fee: "20",
    isFree: false,
    first: 55,
    second: 30,
    third: 15,
  });

  async function create() {
    if (form.name.trim().length < 3) {
      toast({
        variant: "destructive",
        title: "Nombre muy corto",
        description: "Mínimo 3 caracteres",
      });
      return;
    }
    const split = { first: form.first, second: form.second, third: form.third };
    if (!validatePrizeSplit(split)) {
      toast({
        variant: "destructive",
        title: "Reparto inválido",
        description: "Los premios deben sumar 90% (el 10% va a costos).",
      });
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("leagues")
      .insert({
        name: form.name.trim(),
        description: form.description.trim() || null,
        owner_id: user.id,
        entry_fee_cents: form.isFree ? 0 : Math.round(Number(form.entry_fee) * 100),
        prize_split: split,
        is_public: false,
      })
      .select()
      .single();

    if (error) {
      toast({
        variant: "destructive",
        title: "Error al crear",
        description: error.message,
      });
      setLoading(false);
      return;
    }

    toast({ variant: "success", title: "¡Liga creada!" });
    router.push(`/ligas/${data.id}`);
    router.refresh();
  }

  return (
    <Modal title="Crear nueva liga" onClose={onClose}>
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label>Nombre de la liga</Label>
          <Input
            placeholder="Papás del Colegio"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Descripción (opcional)</Label>
          <Input
            placeholder="Quiniela de los papás de 5to grado"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="free"
            checked={form.isFree}
            onChange={(e) => setForm({ ...form, isFree: e.target.checked })}
            className="h-4 w-4 accent-gold"
          />
          <Label htmlFor="free" className="cursor-pointer">
            Liga gratis (solo por diversión, sin pozo)
          </Label>
        </div>

        {!form.isFree && (
          <>
            <div className="space-y-1.5">
              <Label>Inscripción por persona (USD)</Label>
              <Input
                type="number"
                min={1}
                value={form.entry_fee}
                onChange={(e) => setForm({ ...form, entry_fee: e.target.value })}
              />
            </div>

            <div>
              <Label>Reparto del pozo (debe sumar 90%)</Label>
              <div className="grid grid-cols-3 gap-2 mt-1.5">
                <SplitInput
                  label="🥇 1°"
                  value={form.first}
                  onChange={(v) => setForm({ ...form, first: v })}
                />
                <SplitInput
                  label="🥈 2°"
                  value={form.second}
                  onChange={(v) => setForm({ ...form, second: v })}
                />
                <SplitInput
                  label="🥉 3°"
                  value={form.third}
                  onChange={(v) => setForm({ ...form, third: v })}
                />
              </div>
              <p className="text-[11px] text-white/40 mt-2">
                El 10% restante se destina a costos tecnológicos.
              </p>
            </div>
          </>
        )}

        <Button className="w-full" size="lg" onClick={create} disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : <Plus />}
          Crear liga
        </Button>
      </div>
    </Modal>
  );
}

function SplitInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="text-[11px] text-white/50 mb-1 text-center">{label}</div>
      <div className="relative">
        <Input
          type="number"
          min={0}
          max={90}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="text-center pr-6"
        />
        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 text-xs">
          %
        </span>
      </div>
    </div>
  );
}

function JoinLeagueDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function join() {
    if (code.trim().length < 4) {
      toast({
        variant: "destructive",
        title: "Código inválido",
        description: "Revisa el código que te compartieron",
      });
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.rpc("join_league_by_code", {
      p_code: code.trim(),
    });

    if (error) {
      toast({
        variant: "destructive",
        title: "No se pudo unir",
        description: error.message,
      });
      setLoading(false);
      return;
    }

    toast({ variant: "success", title: "¡Te uniste a la liga!" });
    router.push(`/ligas/${data}`);
    router.refresh();
  }

  return (
    <Modal title="Unirme con código" onClose={onClose}>
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label>Código de invitación</Label>
          <Input
            placeholder="ABC123"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            className="text-center font-display text-2xl tracking-[0.3em] uppercase"
            maxLength={8}
          />
        </div>
        <p className="text-xs text-white/40">
          Pídele el código al organizador de tu grupo. Después de unirte podrás
          pagar la inscripción de esa liga.
        </p>
        <Button
          className="w-full"
          size="lg"
          variant="neon"
          onClick={join}
          disabled={loading}
        >
          {loading ? <Loader2 className="animate-spin" /> : <LogIn />}
          Unirme
        </Button>
      </div>
    </Modal>
  );
}
