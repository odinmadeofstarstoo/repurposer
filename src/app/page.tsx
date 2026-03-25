import Link from "next/link";
import {
  Hash,
  Briefcase,
  Video,
  Mail,
  MessageCircle,
  Quote,
  ArrowRight,
  Check,
  Sparkles,
  Zap,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const outputFormats = [
  {
    icon: Hash,
    name: "X/Twitter Thread",
    description: "Engaging tweet threads with hooks that drive engagement",
  },
  {
    icon: Briefcase,
    name: "LinkedIn Post",
    description: "Professional posts optimized for the LinkedIn algorithm",
  },
  {
    icon: Video,
    name: "TikTok/IG Caption",
    description: "Scroll-stopping captions with trending hashtags",
  },
  {
    icon: Mail,
    name: "Newsletter Snippet",
    description: "Email-ready summaries your subscribers will love",
  },
  {
    icon: MessageCircle,
    name: "Reddit Post",
    description: "Authentic discussion posts that spark conversation",
  },
  {
    icon: Quote,
    name: "Key Quotes",
    description: "Shareable pull-quotes perfect for graphics and reposts",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try it out",
    features: [
      "3 repurposes per month",
      "All 6 output formats",
      "URL scraping",
      "Copy to clipboard",
    ],
    cta: "Get Started Free",
    href: "/app",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For content creators",
    features: [
      "Unlimited repurposes",
      "All 6 output formats",
      "URL scraping",
      "Priority processing",
      "Custom tone settings",
      "Export to CSV",
    ],
    cta: "Start Pro Plan",
    href: "/pricing",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "/month",
    description: "For agencies & teams",
    features: [
      "Everything in Pro",
      "5 team members",
      "Brand voice presets",
      "API access",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Start Team Plan",
    href: "/pricing",
    highlighted: false,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-20 pb-32 sm:px-6">
        {/* Background gradient effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-purple-600/10 blur-[120px]" />
          <div className="absolute top-40 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-1.5 text-sm text-purple-300">
            <Sparkles className="h-3.5 w-3.5" />
            Built with AI — ship content 10x faster
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Repurpose Any Content Into{" "}
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              10+ Social Posts
            </span>{" "}
            in Seconds
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 sm:text-xl">
            Paste a URL or text. Get ready-to-post content for X, LinkedIn,
            TikTok, Reddit, and more. One click. All platforms.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/app">
              <Button size="lg" className="text-base px-8 py-4">
                Try Free — No Sign Up Required
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" size="lg" className="text-base px-8 py-4">
                View Pricing
              </Button>
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-yellow-500" />
              Powered by Claude AI
            </div>
            <div className="h-4 w-px bg-gray-800" />
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-blue-400" />
              Works with any URL
            </div>
            <div className="h-4 w-px bg-gray-800" />
            <div>6 output formats</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-gray-800/50 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Three steps. Six platforms. Zero effort.
            </h2>
            <p className="mt-4 text-gray-400">
              From blog post to social media empire in under 30 seconds.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Paste your content",
                description:
                  "Drop in a URL or paste any text — blog post, article, YouTube transcript, podcast notes, anything.",
              },
              {
                step: "02",
                title: "AI does the work",
                description:
                  "Claude AI analyzes your content and creates platform-optimized posts with the right tone, length, and hooks.",
              },
              {
                step: "03",
                title: "Copy & post",
                description:
                  "One-click copy for each platform. Paste directly into X, LinkedIn, TikTok, Reddit, or your newsletter.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-5xl font-bold text-purple-500/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Output Formats */}
      <section className="border-t border-gray-800/50 bg-gray-950/50 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Six formats. One click.
            </h2>
            <p className="mt-4 text-gray-400">
              Every output is tailored to the platform&apos;s best practices and
              audience expectations.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {outputFormats.map((format) => (
              <Card key={format.name}>
                <CardContent className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/10">
                    <format.icon className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{format.name}</h3>
                    <p className="mt-1 text-sm text-gray-400">
                      {format.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-gray-800/50 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-gray-400">
              Start free. Upgrade when you need more.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                glow={plan.highlighted}
                className={
                  plan.highlighted
                    ? "border-purple-500/30 relative"
                    : ""
                }
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-0.5 text-xs font-medium text-white">
                    Most Popular
                  </div>
                )}
                <CardContent className="pt-8">
                  <h3 className="text-lg font-semibold text-white">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-500">{plan.description}</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-gray-300"
                      >
                        <Check className="h-4 w-4 shrink-0 text-purple-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link href={plan.href} className="block">
                      <Button
                        variant={plan.highlighted ? "primary" : "secondary"}
                        className="w-full"
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-800/50 bg-gradient-to-b from-gray-950/50 to-[#030014] px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Stop writing the same post six times.
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Let AI handle the repurposing. You handle the strategy.
          </p>
          <div className="mt-8">
            <Link href="/app">
              <Button size="lg" className="text-base px-8 py-4">
                Try Repurposer Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
