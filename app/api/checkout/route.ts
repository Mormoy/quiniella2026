import { NextResponse } from "next/server";
import { stripe, ENTRY_FEE_CENTS, CURRENCY } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("users")
    .select("paid, username")
    .eq("id", user.id)
    .single();

  if (profile?.paid) {
    return NextResponse.json({ error: "Ya estás inscrito" }, { status: 400 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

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
              description: "Inscripción a la liga de predicciones del Mundial",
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

    // Guardar registro de pago pendiente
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
