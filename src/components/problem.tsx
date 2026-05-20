import { FadeIn, StaggerContainer, StaggerItem } from "./motion-wrapper";

const problems = [
  {
    number: "01",
    title: "Global AI tools don't get CBSE.",
    body: "ChatGPT and Quizlet were built for US schools. They don't understand 5-mark answers, NCERT chapter structure, or how Indian boards actually mark your paper.",
  },
  {
    number: "02",
    title: "YouTube is free but chaotic.",
    body: "Twelve hours of lectures for one chapter, zero personalized practice, and no feedback on what you actually wrote. Watching a video doesn't prepare you to write an exam.",
  },
  {
    number: "03",
    title: "Tuition is expensive and slow.",
    body: "₹3,000 a month for group classes that don't adapt to you, your weak chapters, or your schedule. The same pace for every student isn't a system — it's a compromise.",
  },
];

export function Problem() {
  return (
    <section className="py-28 lg:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight tracking-[-0.02em] mb-20 max-w-xl">
            Studying for boards shouldn&apos;t feel this messy.
          </h2>
        </FadeIn>

        <StaggerContainer className="grid gap-0">
          {problems.map((problem, i) => (
            <StaggerItem key={i} delay={i * 0.05}>
              <div className="group relative grid sm:grid-cols-[auto_1fr] gap-6 sm:gap-12 py-10 border-b border-border last:border-b-0 hover:bg-surface/40 px-4 -mx-4 rounded-xl transition-colors duration-300">
                {/* Large background number */}
                <div className="hidden sm:block relative w-24 shrink-0">
                  <span
                    className="absolute -top-3 left-0 font-display text-7xl font-medium select-none pointer-events-none transition-all duration-500"
                    style={{
                      color: "transparent",
                      WebkitTextStroke: "1px var(--border-color)",
                    }}
                  >
                    {problem.number}
                  </span>
                  {/* Small visible number */}
                  <span className="relative text-sm font-mono text-accent font-medium mt-1 block">
                    {problem.number}
                  </span>
                </div>

                <div className="space-y-3 max-w-2xl">
                  {/* Mobile number */}
                  <span className="sm:hidden text-xs font-mono text-accent font-medium">
                    {problem.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl text-foreground leading-snug tracking-[-0.015em]">
                    {problem.title}
                  </h3>
                  <p className="text-muted text-base leading-relaxed">
                    {problem.body}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
