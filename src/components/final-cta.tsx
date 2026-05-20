import { FadeIn } from "./motion-wrapper";
import { WaitlistForm } from "./waitlist-form";

export function FinalCta() {
  return (
    <section className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgb(45 91 255 / 0.06), transparent)",
        }}
      />

      <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center relative">
        <FadeIn>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight tracking-[-0.025em] mb-6">
            Your boards.{" "}
            <span className="text-accent">Smarter.</span>
          </h2>
          <p className="text-muted text-base sm:text-lg leading-relaxed mb-10 max-w-md mx-auto">
            Launching in Kerala first. India next.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="max-w-sm mx-auto">
            <WaitlistForm source="final-cta" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
