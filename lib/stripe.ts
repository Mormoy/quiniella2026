import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-11-20.acacia" as Stripe.LatestApiVersion,
  appInfo: {
    name: "Quiniela Mundialera",
    version: "1.0.0",
  },
});

export const ENTRY_FEE_CENTS = parseInt(
  process.env.NEXT_PUBLIC_ENTRY_FEE_CENTS ?? "2500",
  10
);
export const CURRENCY = process.env.NEXT_PUBLIC_CURRENCY ?? "USD";
