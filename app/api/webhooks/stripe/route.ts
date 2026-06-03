import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error("[stripe webhook] signature error", err.message);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  const admin = createAdminClient();

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.user_id;
    const leagueId = session.metadata?.league_id;

    if (userId && session.payment_status === "paid") {
      if (leagueId) {
        // Pago de LIGA privada → marcar membresía como pagada
        await admin
          .from("league_members")
          .upsert(
            {
              league_id: leagueId,
              user_id: userId,
              paid: true,
              role: "member",
            },
            { onConflict: "league_id,user_id" }
          );
      } else {
        // Pago GLOBAL → marcar usuario como pagado
        await admin.from("users").update({ paid: true }).eq("id", userId);
      }

      // Actualizar el registro de pago (sirve para ambos casos)
      await admin
        .from("payments")
        .update({
          status: "succeeded",
          stripe_payment_intent: session.payment_intent as string,
        })
        .eq("stripe_session_id", session.id);
    }
  }

  if (event.type === "checkout.session.expired" || event.type === "payment_intent.payment_failed") {
    const obj = event.data.object as any;
    const sessionId = obj.id || obj.metadata?.session_id;
    if (sessionId) {
      await admin
        .from("payments")
        .update({ status: "failed" })
        .eq("stripe_session_id", sessionId);
    }
  }

  return NextResponse.json({ received: true });
}
