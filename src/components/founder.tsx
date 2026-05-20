import { FadeIn } from "./motion-wrapper";

export function Founder() {
  return (
    <section className="py-28 lg:py-36 bg-surface/40">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <FadeIn>
          <div className="relative text-center">
            {/* Large quote mark */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 font-display text-[8rem] leading-none select-none pointer-events-none"
              style={{ color: "var(--border-color)" }}
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <blockquote className="relative space-y-8">
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl text-foreground leading-snug tracking-[-0.02em] max-w-3xl mx-auto">
                I built Boardly because I struggled finding study tools made for
                how Indian students actually learn. CBSE is hard enough — your
                study app shouldn&apos;t be.
              </p>

              <footer className="flex flex-col items-center gap-3">
                <div className="w-8 h-px bg-border" />
                <div className="space-y-1">
                  <cite className="not-italic text-sm font-medium text-foreground">
                    Qais, Founder
                  </cite>
                  <p className="text-xs text-muted">
                    Built in Kochi, Kerala · Survived CBSE boards
                  </p>
                </div>
              </footer>
            </blockquote>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
