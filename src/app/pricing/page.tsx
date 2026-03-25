"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying things out",
    features: [
      "3 repurposes per month",
      "All 6 output formats",
      "URL scraping",
      "Copy to clipboard",
    ],
    limitations: [
      "No custom tone settings",
      "No export options",
      "No API access",
    ],
    cta: "Get Started Free",
    highlighted: false,
    stripeplan: null,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For serious content creators",
    features: [
      "Unlimited repurposes",
      "All 6 output formats",
      "URL scraping",
      "Priority AI processing",
      "Custom tone settings",
      "Export to CSV",
      "Email support",
    ],
    limitations: [],
    cta: "Start Pro Plan",
    highlighted: true,
    stripeplan: "pro",
  },
  {
    id: "team",
    name: "Team",
    price: "$49",
    period: "/month",
    description: "For agencies and marketing teams",
    features: [
      "Everything in Pro",
      "5 team members",
      "Brand voice presets",
      "API access",
      "Analytics dashboard",
      "Bulk processing",
      "Priority support",
      "Custom integrations",
    ],
    limitations: [],
    cta: "Start Team Plan",
    highlighted: false,
    stripeplan: "team",
  },
];

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  async function handleCheckout(plan: string | null) {
    if (!plan) {
      window.location.href = "/app";
      return;
    }

    setLoadingPlan(plan);

    try {
      const res = await fetch("/api/stripe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Failed to create checkout session");
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-white sm:text-5xl">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-lg text-gray-400">
          Start free, upgrade when you&apos;re ready. No hidden fees.
        </p>
      </div>

      {/* Plans */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            glow={plan.highlighted}
            className={
              plan.highlighted ? "border-purple-500/30 relative" : ""
            }
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-1 text-xs font-medium text-white">
                Most Popular
              </div>
            )}
            <CardContent className="pt-8 flex flex-col h-full">
              <div>
                <h2 className="text-xl font-bold text-white">{plan.name}</h2>
                <p className="mt-1 text-sm text-gray-500">{plan.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">
                    {plan.price}
                  </span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
              </div>

              <ul className="mt-8 space-y-3 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-gray-300"
                  >
                    <Check className="h-4 w-4 shrink-0 text-purple-400" />
                    {feature}
                  </li>
                ))}
                {plan.limitations.map((limitation) => (
                  <li
                    key={limitation}
                    className="flex items-center gap-3 text-sm text-gray-600"
                  >
                    <div className="h-4 w-4 shrink-0 flex items-center justify-center">
                      <div className="h-0.5 w-2.5 bg-gray-700 rounded" />
                    </div>
                    {limitation}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  variant={plan.highlighted ? "primary" : "secondary"}
                  className="w-full"
                  onClick={() => handleCheckout(plan.stripeplan)}
                  disabled={loadingPlan === plan.stripeplan}
                >
                  {loadingPlan === plan.stripeplan ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Redirecting...
                    </>
                  ) : (
                    plan.cta
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-24 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-10">
          Frequently asked questions
        </h2>
        <div className="space-y-6">
          {[
            {
              q: "Can I try it before paying?",
              a: "Yes! The free plan gives you 3 repurposes per month with full access to all 6 output formats. No credit card required.",
            },
            {
              q: "What content can I repurpose?",
              a: "Any text-based content: blog posts, articles, YouTube transcripts, podcast notes, whitepapers, newsletters, and more. Just paste a URL or the text directly.",
            },
            {
              q: "Can I cancel anytime?",
              a: "Absolutely. Cancel your subscription at any time. You'll keep access until the end of your billing period.",
            },
            {
              q: "What AI model do you use?",
              a: "We use Anthropic's Claude AI, one of the most capable and reliable language models available. It produces high-quality, nuanced content that sounds human.",
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="rounded-lg border border-gray-800 bg-gray-900/30 p-6"
            >
              <h3 className="font-semibold text-white">{faq.q}</h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
