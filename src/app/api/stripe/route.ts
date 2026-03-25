import Stripe from "stripe";

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-02-25.clover",
  });
}

const PRICE_IDS: Record<string, { name: string; price: number }> = {
  pro: { name: "Pro", price: 1900 },
  team: { name: "Team", price: 4900 },
};

export async function POST(request: Request) {
  try {
    const { plan } = await request.json();

    if (!plan || !PRICE_IDS[plan]) {
      return Response.json({ error: "Invalid plan" }, { status: 400 });
    }

    const planInfo = PRICE_IDS[plan];

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Repurposer ${planInfo.name}`,
              description: `Monthly subscription to Repurposer ${planInfo.name} plan`,
            },
            unit_amount: planInfo.price,
            recurring: { interval: "month" },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${request.headers.get("origin") || "http://localhost:3000"}/app?success=true`,
      cancel_url: `${request.headers.get("origin") || "http://localhost:3000"}/pricing?canceled=true`,
    });

    return Response.json({ url: session.url });
  } catch (error) {
    console.error("Stripe error:", error);
    return Response.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
