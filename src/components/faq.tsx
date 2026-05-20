import { FadeIn } from "./motion-wrapper";
import { Accordion } from "./ui/accordion";

const faqs = [
  {
    question: "When does Boardly launch?",
    answer:
      "We're launching Class 10 first in early 2026, followed by Class 9 and 11. Join the waitlist and we'll notify you the moment your class is live — and we'll prioritize launches based on waitlist size.",
  },
  {
    question: "Which subjects will Boardly support?",
    answer:
      "At launch, all core CBSE subjects for Class 10: Maths, Science, Social Science, English, and Hindi. More subjects and classes rolling out through 2026.",
  },
  {
    question: "How does Boardly decide which topics are high-priority?",
    answer:
      "We analyze 10+ years of public CBSE board question papers to identify frequently tested concepts and chapter patterns. This is pattern analysis based on historical data — not a prediction of any specific exam. Boardly is not affiliated with CBSE.",
  },
  {
    question: "How does AI grading work?",
    answer:
      "You write your answer, our AI evaluates it against a CBSE-style marking scheme, and gives you step-by-step feedback. It's a practice tool to help you learn how to write better exam answers — not an official evaluation from any board or institution.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Yes. We follow India's Digital Personal Data Protection Act. We collect only what's needed to run the product, we don't sell your data to anyone, and parents can request deletion of their child's data at any time.",
  },
  {
    question: "Can my parents pay through UPI?",
    answer:
      "Yes — UPI, debit cards, credit cards, and popular wallets are all supported at launch. No foreign payment methods required.",
  },
  {
    question: "Do you support Hindi and other Indian languages?",
    answer:
      "Class 10 launches in English and Manglish (mixed Malayalam–English). Hindi and Hinglish support is on our 2026 roadmap. If you'd like a specific language prioritized, mention it when you join the waitlist.",
  },
  {
    question: "What if Boardly doesn't work for me?",
    answer:
      "Cancel anytime — no lock-ins, no questions asked. We offer a 7-day money-back guarantee on your first paid month. We'd rather lose a subscriber than trap one.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">
          {/* Left */}
          <FadeIn>
            <div className="lg:sticky lg:top-24 self-start space-y-4">
              <span className="text-xs font-mono text-accent tracking-widest uppercase">
                FAQ
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-foreground leading-tight tracking-[-0.02em]">
                Questions?
                <br />
                We&apos;ve got answers.
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                If something&apos;s still unclear, write to us at{" "}
                <a
                  href="mailto:hello@boardly.in"
                  className="text-accent hover:underline"
                >
                  hello@boardly.in
                </a>
              </p>
            </div>
          </FadeIn>

          {/* Accordion */}
          <FadeIn delay={0.1}>
            <Accordion items={faqs} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
