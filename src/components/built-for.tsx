import { FadeIn, StaggerContainer, StaggerItem } from "./motion-wrapper";

const classes = [
  {
    grade: "Class 8",
    tag: "Coming soon",
    tagVariant: "muted",
    highlight: false,
  },
  {
    grade: "Class 9",
    tag: "Coming next",
    tagVariant: "accent",
    highlight: false,
  },
  {
    grade: "Class 10",
    tag: "Available at launch",
    tagVariant: "accent",
    highlight: true,
  },
  {
    grade: "Class 11",
    tag: "Coming next",
    tagVariant: "accent",
    highlight: false,
  },
  {
    grade: "Class 12",
    tag: "Coming soon",
    tagVariant: "muted",
    highlight: false,
  },
];

export function BuiltFor() {
  return (
    <section className="py-28 lg:py-36 bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-14">
            <span className="text-xs font-mono text-accent tracking-widest uppercase">
              Who it&apos;s for
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight tracking-[-0.02em] mt-3">
              Built for every CBSE student.
              <br />
              <span className="text-muted">Class 8 to 12.</span>
            </h2>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {classes.map((cls, i) => (
            <StaggerItem key={i} delay={i * 0.06}>
              <div
                className={`relative rounded-2xl border p-5 text-center transition-all duration-300 ${
                  cls.highlight
                    ? "border-accent bg-accent-muted shadow-lg shadow-accent/10"
                    : "border-border bg-surface hover:border-border/80 hover:bg-surface/80"
                }`}
              >
                {cls.highlight && (
                  <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
                )}

                <p
                  className={`font-display text-xl tracking-tight mb-3 ${
                    cls.highlight ? "text-accent" : "text-foreground"
                  }`}
                >
                  {cls.grade}
                </p>

                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    cls.highlight
                      ? "bg-accent text-white"
                      : cls.tagVariant === "accent"
                      ? "bg-accent-muted text-accent border border-accent/20"
                      : "bg-border/50 text-muted"
                  }`}
                >
                  {cls.tag}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.2}>
          <p className="text-center text-sm text-muted mt-8 max-w-md mx-auto">
            Join the waitlist and pick your class — we&apos;ll launch in your grade order.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
