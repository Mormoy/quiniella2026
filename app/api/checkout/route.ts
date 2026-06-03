import { NextResponse } from "next/server";
import { stripe, ENTRY_FEE_CENTS, CURRENCY } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  // ¿Pago de liga privada o pago global?
  let leagueId: string | null = null;
  try {
    const body = await req.json();
    leagueId = body?.leagueId ?? null;
  } catch {
    // sin body = pago global
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // ---------- Pago por LIGA privada ----------
  if (leagueId) {
    const { data: league } = await supabase
      .from("leagues")
      .select("id, name, entry_fee_cents, currency")
      .eq("id", leagueId)
      .single();

    if (!league) {
      return NextResponse.json({ error: "Liga no encontrada" }, { status: 404 });
    }
    if (league.entry_fee_cents <= 0) {
      return NextResponse.json(
        { error: "Esta liga es gratis" },
        { status: 400 }
      );
    }

    // ¿Ya pagó esta liga?
    const { data: membership } = await supabase
      .from("league_members")
      .select("paid")
      .eq("league_id", leagueId)
      .eq("user_id", user.id)
      .maybeSingle();
    if (membership?.paid) {
      return NextResponse.json(
        { error: "Ya estás inscrito en esta liga" },
        { status: 400 }
      );
    }

    try {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        customer_email: user.email,
        line_items: [
          {
            price_data: {
              currency: league.currency.toLowerCase(),
              product_data: {
                name: `Inscripción · ${league.name}`,
                description: "Quiniela Mundialera 2026 — Liga privada",
              },
              unit_amount: league.entry_fee_cents,
            },
            quantity: 1,
          },
        ],
        metadata: { user_id: user.id, league_id: league.id },
        success_url: `${appUrl}/ligas/${league.id}?inscrito=1`,
        cancel_url: `${appUrl}/ligas/${league.id}`,
      });

      await supabase.from("payments").insert({
        user_id: user.id,
        league_id: league.id,
        amount_cents: league.entry_fee_cents,
        currency: league.currency,
        status: "pending",
        stripe_session_id: session.id,
      });

      return NextResponse.json({ url: session.url });
    } catch (error: any) {
      console.error("[stripe league checkout]", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }

  // ---------- Pago GLOBAL (liga abierta) ----------
  const { data: profile } = await supabase
    .from("users")
    .select("paid, username")
    .eq("id", user.id)
    .single();

  if (profile?.paid) {
    return NextResponse.json({ error: "Ya estás inscrito" }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: user.email,
      line_items: [
        {
          price_data: {
            currency: CURRENCY.toLowerCase(),
            product_data: {
              name: "Quiniela Mundialera 2026",
              description: "Inscripción a la liga global de predicciones",
            },
            unit_amount: ENTRY_FEE_CENTS,
          },
          quantity: 1,
        },
      ],
      metadata: { user_id: user.id, username: profile?.username ?? "" },
      success_url: `${appUrl}/pago/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/pago`,
    });

    await supabase.from("payments").insert({
      user_id: user.id,
      amount_cents: ENTRY_FEE_CENTS,
      currency: CURRENCY,
      status: "pending",
      stripe_session_id: session.id,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("[stripe checkout]", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
