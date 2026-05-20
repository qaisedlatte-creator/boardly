import { FadeIn } from "./motion-wrapper";

/* ——— Mini mockup components ——— */

function PYQMockup() {
  return (
    <div className="rounded-xl bg-background border border-border p-4 shadow-sm space-y-4">
      <div className="flex items-center gap-2 text-xs text-muted">
        <span className="px-2 py-0.5 rounded bg-accent-muted text-accent font-medium">Science — Ch. 1</span>
        <span>2023 Board Paper</span>
      </div>
      <p className="text-sm text-foreground leading-relaxed">
        What happens when baking soda is added to hydrochloric acid? Write the chemical equation.
      </p>
      <div className="space-y-1.5">
        {["Effervescence is produced", "CO₂ gas is released", "NaCl is formed"].map(
          (opt, i) => (
            <div
              key={i}
              className={`flex items-center gap-2.5 p-2.5 rounded-lg text-xs border transition-colors ${
                i === 0
                  ? "bg-accent-muted border-accent/20 text-accent"
                  : "border-border text-muted"
              }`}
            >
              <div
                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                  i === 0 ? "border-accent bg-accent" : "border-border"
                }`}
              >
                {i === 0 && (
                  <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                    <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              {opt}
            </div>
          )
        )}
      </div>
      <div className="flex items-center gap-2 pt-1">
        <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
          <div className="h-full w-[45%] rounded-full bg-accent" />
        </div>
        <span className="text-xs text-muted">23 of 50 done</span>
      </div>
    </div>
  );
}

function ManglishMockup() {
  return (
    <div className="rounded-xl bg-background border border-border overflow-hidden shadow-sm">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface/50">
        <div className="w-2 h-2 rounded-full bg-accent" />
        <span className="text-xs text-muted">Boardly Doubt Solver</span>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex justify-end">
          <div className="bg-accent-muted rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-xs text-foreground max-w-[85%] leading-relaxed">
            covalent bonds explain cheyyamo? teacher paranjathu manasilayilla 😅
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-surface border border-border rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs text-muted max-w-[90%] leading-relaxed space-y-1.5">
            <p>Sure! Covalent bond means two atoms share electrons — oru atom-nte electrons okke own cheyyanulla.</p>
            <p>For example, H₂O-il oxygen-um hydrogen-um electrons share cheyyunnu. Got it?</p>
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-accent-muted rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-xs text-foreground max-w-[75%]">
            ha now it makes sense! thank you 🙏
          </div>
        </div>
      </div>
    </div>
  );
}

function GradingMockup() {
  const steps = [
    { label: "Definition of refraction", marks: "1/1", color: "text-emerald-500" },
    { label: "Snell's law stated", marks: "1/1", color: "text-emerald-500" },
    { label: "Diagram with normal ray", marks: "0.5/1", color: "text-amber-500" },
    { label: "Example application", marks: "1/2", color: "text-amber-500" },
  ];

  return (
    <div className="rounded-xl bg-background border border-border shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-surface/50 flex items-center justify-between">
        <span className="text-xs text-muted">Your Answer · Q4b (5 marks)</span>
        <span className="text-xs font-medium text-amber-500">3.5 / 5</span>
      </div>
      <div className="p-4 space-y-2">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-3 py-1.5">
            <div
              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                step.color === "text-emerald-500"
                  ? "border-emerald-500/30 bg-emerald-500/10"
                  : "border-amber-500/30 bg-amber-500/10"
              }`}
            >
              {step.color === "text-emerald-500" ? (
                <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                  <path d="M1 3L3 5L7 1" stroke="#10b981" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="8" height="2" viewBox="0 0 8 2" fill="none">
                  <path d="M1 1H7" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              )}
            </div>
            <span className="flex-1 text-xs text-foreground">{step.label}</span>
            <span className={`text-xs font-mono font-medium ${step.color}`}>{step.marks}</span>
          </div>
        ))}
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-xs text-muted leading-relaxed">
            <span className="text-foreground font-medium">Tip:</span> Add a labelled diagram with the angle of incidence — that&apos;s where you lost the mark.
          </p>
        </div>
      </div>
    </div>
  );
}

function WeakChaptersMockup() {
  const chapters = [
    { name: "Light", pct: 84, color: "bg-emerald-500" },
    { name: "Electricity", pct: 61, color: "bg-amber-500" },
    { name: "Carbon Compounds", pct: 38, color: "bg-red-500" },
    { name: "Heredity", pct: 25, color: "bg-red-500" },
  ];

  return (
    <div className="rounded-xl bg-background border border-border shadow-sm p-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-medium text-foreground">Chapter Mastery</p>
        <span className="text-xs text-muted">Class 10 Science</span>
      </div>
      <div className="space-y-3">
        {chapters.map((ch, i) => (
          <div key={i} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-foreground">{ch.name}</span>
              <span
                className={`text-xs font-medium ${
                  ch.pct >= 70
                    ? "text-emerald-500"
                    : ch.pct >= 50
                    ? "text-amber-500"
                    : "text-red-500"
                }`}
              >
                {ch.pct}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-border overflow-hidden">
              <div
                className={`h-full rounded-full ${ch.color}`}
                style={{ width: `${ch.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted pt-3 border-t border-border">
        Focus on Carbon Compounds next — 4 questions asked in last 3 years.
      </p>
    </div>
  );
}

/* ——— Feature blocks ——— */

const features = [
  {
    id: "pyq",
    label: "01",
    title: "Practice Every Previous Year Question",
    description:
      "Ten years of CBSE board papers, organized chapter by chapter. Practice the questions that actually got asked, with instant feedback on every answer.",
    caveat: "Pattern analysis based on previous papers. Not affiliated with CBSE.",
    mockup: <PYQMockup />,
  },
  {
    id: "manglish",
    label: "02",
    title: "Smart Doubt-Solving in Manglish",
    description:
      "Stuck on a chapter? Ask in English, Malayalam, or freely mix both — the way you actually think. Boardly explains the way your favorite teacher would.",
    mockup: <ManglishMockup />,
  },
  {
    id: "grading",
    label: "03",
    title: "AI-Graded Answers, CBSE Style",
    description:
      "Write your 5-mark answer. Get marked step by step, with feedback on where you lost marks and exactly how to fix it. Practice writing exam answers, not just memorizing them.",
    caveat: "AI grading is a study aid, not an official evaluation.",
    mockup: <GradingMockup />,
  },
  {
    id: "weak",
    label: "04",
    title: "Find Your Weak Chapters Fast",
    description:
      "Boardly tracks what you're missing and builds personalized practice sets around your actual gaps. Spend time where it actually moves the needle.",
    mockup: <WeakChaptersMockup />,
  },
];

export function Features() {
  return (
    <section id="features" className="py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="mb-20">
            <span className="text-xs font-mono text-accent tracking-widest uppercase">
              What Boardly does
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight tracking-[-0.02em] mt-3 max-w-lg">
              Built for how CBSE boards actually work.
            </h2>
          </div>
        </FadeIn>

        <div className="space-y-28 lg:space-y-36">
          {features.map((feature, i) => (
            <FadeIn key={feature.id} delay={0.05}>
              <div
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Text */}
                <div className="space-y-5 max-w-md">
                  <span className="text-xs font-mono text-accent tracking-widest">
                    {feature.label}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-foreground leading-snug tracking-[-0.015em]">
                    {feature.title}
                  </h3>
                  <p className="text-muted text-base leading-relaxed">
                    {feature.description}
                  </p>
                  {feature.caveat && (
                    <p className="text-xs text-muted/60 italic border-l-2 border-border pl-3">
                      {feature.caveat}
                    </p>
                  )}
                </div>

                {/* Mockup */}
                <div className="relative">
                  {/* Soft glow */}
                  <div className="absolute inset-0 rounded-2xl bg-accent/5 blur-2xl scale-110 pointer-events-none" />
                  <div className="relative">{feature.mockup}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
