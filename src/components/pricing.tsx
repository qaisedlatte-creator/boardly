import { Check } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "./motion-wrapper";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    tagline: "Try Boardly out",
    price: "₹0",
    period: "forever",
    features: [
      "3 chapters per subject",
      "5 doubts per day",
      "Basic flashcards",
      "PYQ practice (limited)",
    ],
    cta: "Start for free",
    href: "#waitlist",
    highlight: false,
    badge: null,
  },
  {
    name: "Monthly",
    tagline: "Everything unlocked",
    price: "₹199",
    period: "per month",
    features: [
      "All chapters, all subjects",
      "Unlimited doubt-solving",
      "AI-graded 5-mark answers",
      "Progress tracking",
      "Manglish support",
    ],
    cta: "Join the waitlist",
    href: "#waitlist",
    highlight: false,
    badge: null,
  },
  {
    name: "Quarterly",
    tagline: "Exam-term ready",
    price: "₹499",
    period: "per quarter",
    features: [
      "Everything in Monthly",
      "Priority doubt-solving",
      "Topic priority reports",
      "Exam-readiness score",
      "WhatsApp study reminders",
    ],
    cta: "Lock in early access",
    href: "#waitlist",
    highlight: true,
    badge: "Most Popular",
    savings: "Save ₹98",
  },
];

function CheckItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2.5 text-sm text-muted">
      <Check
        size={14}
        className="text-accent mt-0.5 shrink-0"
        strokeWidth={2.5}
      />
      {text}
    </li>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-accent tracking-widest uppercase">
              Pricing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight tracking-[-0.02em] mt-3">
              Honest pricing.
              <br />
              <span className="text-muted">Made for Indian students.</span>
            </h2>
          </div>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto items-start">
          {plans.map((plan, i) => (
            <StaggerItem key={i} delay={i * 0.08}>
              <div
                className={`relative rounded-2xl border p-6 flex flex-col gap-6 transition-all ${
                  plan.highlight
                    ? "border-accent bg-surface shadow-xl shadow-accent/10"
                    : "border-border bg-surface hover:border-border/60"
                }`}
              >
                {/* Top glow line for highlight */}
                {plan.highlight && (
                  <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
                )}

                {/* Header */}
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p
                        className={`text-xs font-mono tracking-widest uppercase ${
                          plan.highlight ? "text-accent" : "text-muted"
                        }`}
                      >
                        {plan.name}
                      </p>
                      <p className="text-sm text-muted mt-0.5">{plan.tagline}</p>
                    </div>
                    {plan.badge && (
                      <span className="text-xs font-medium bg-accent text-white px-2 py-0.5 rounded-full">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1.5 mt-4">
                    <span
                      className={`font-display text-4xl tracking-tight ${
                        plan.highlight ? "text-foreground" : "text-foreground"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm text-muted">{plan.period}</span>
                  </div>

                  {plan.savings && (
                    <span className="inline-block mt-1.5 text-xs font-medium text-accent">
                      {plan.savings}
                    </span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-2.5 flex-1">
                  {plan.features.map((f, j) => (
                    <CheckItem key={j} text={f} />
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={plan.href}
                  className={`w-full h-11 rounded-[0.625rem] text-sm font-medium flex items-center justify-center transition-all duration-200 active:scale-[0.98] ${
                    plan.highlight
                      ? "bg-accent text-white hover:bg-accent-hover shadow-md shadow-accent/20 hover:shadow-accent/30"
                      : "bg-background text-foreground border border-border hover:bg-surface"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.2}>
          <p className="text-center text-xs text-muted mt-8 max-w-sm mx-auto">
            Launch pricing locked for life if you join the waitlist before we go live.
            Cancel anytime. UPI accepted.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
