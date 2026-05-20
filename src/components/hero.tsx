"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import { WaitlistForm } from "./waitlist-form";

const topics = [
  { name: "Light – Reflection & Refraction", priority: "High priority", dotSize: "w-2.5 h-2.5" },
  { name: "Chemical Reactions & Equations", priority: "High priority", dotSize: "w-2 h-2" },
  { name: "Heredity & Evolution", priority: "Frequently tested", dotSize: "w-1.5 h-1.5" },
];

function MockCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-120, 120], [8, -8]);
  const rotateY = useTransform(x, [-120, 120], [-8, 8]);
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="relative flex items-center justify-center perspective-[1000px]">
      {/* Blue radial glow behind the card */}
      <div className="absolute inset-0 rounded-3xl bg-accent/8 blur-3xl scale-110 pointer-events-none" />

      {/* Floating wrapper */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="hidden md:block"
      >
        <motion.div
          style={{
            rotateX: springRotateX,
            rotateY: springRotateY,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Card */}
          <div className="relative w-80 rounded-2xl border border-border/60 bg-surface/90 backdrop-blur-2xl shadow-2xl overflow-hidden">
            {/* Card inner glow */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

            <div className="p-5">
              {/* Header */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-md bg-accent-muted flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground leading-tight">
                    Top Topics
                  </p>
                  <p className="text-xs text-muted">Class 10 · Science</p>
                </div>
                <div className="ml-auto">
                  <span className="text-xs text-accent bg-accent-muted px-2 py-0.5 rounded-full">
                    10 yrs data
                  </span>
                </div>
              </div>

              {/* Topic rows */}
              <div className="space-y-0.5">
                {topics.map((topic, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-background/60 transition-colors"
                  >
                    <div
                      className={`${topic.dotSize} rounded-full bg-accent shrink-0`}
                    />
                    <span className="text-sm text-foreground flex-1 leading-tight">
                      {topic.name}
                    </span>
                    <span className="text-xs text-muted whitespace-nowrap">
                      {topic.priority}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer bar */}
              <div className="mt-4 pt-3 border-t border-border/50 flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-accent"
                    initial={{ width: "0%" }}
                    animate={{ width: "67%" }}
                    transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span className="text-xs text-muted">3 of 12 chapters</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Mobile: static card */}
      <div className="md:hidden w-full rounded-2xl border border-border/60 bg-surface/90 backdrop-blur-2xl shadow-xl overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="p-5">
          <p className="text-xs font-medium text-foreground mb-3">
            Top Topics · Class 10 Science
          </p>
          <div className="space-y-2">
            {topics.map((topic, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`${topic.dotSize} rounded-full bg-accent shrink-0`} />
                <span className="text-sm text-foreground">{topic.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section
      id="waitlist"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 60% 50% at 70% 40%, rgb(45 91 255 / 0.055), transparent),
            radial-gradient(ellipse 40% 60% at 10% 80%, rgb(45 91 255 / 0.03), transparent)
          `,
        }}
      />
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgb(0 0 0 / 0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: copy + form */}
          <div className="max-w-xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0, ease }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-muted bg-surface border border-border px-3 py-1.5 rounded-full mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Launching in Kerala · Class 10 first
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] text-foreground leading-[1.05] tracking-[-0.025em] mb-6"
            >
              The{" "}
              <span className="relative inline-block text-accent">
                AI study buddy
                {/* Hand-drawn underline */}
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 300 10"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M2 6C40 3 80 2.5 150 4C220 5.5 265 3 298 6"
                    stroke="#2D5BFF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.7 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                  />
                </svg>
              </span>{" "}
              <br className="hidden sm:block" />
              for CBSE students.
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
              className="text-base sm:text-lg text-muted leading-relaxed mb-10 max-w-md"
            >
              Built for Class 8 to 12. Practice every previous year question,
              get instant doubt-solving in{" "}
              <span className="text-foreground font-medium">
                English or Manglish
              </span>
              , and prep smarter — not harder.
            </motion.p>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease }}
              className="max-w-sm"
            >
              <WaitlistForm source="hero-form" />
              <p className="mt-3 text-xs text-muted text-center">
                Join the first wave of CBSE students rethinking exam prep.
              </p>
            </motion.div>
          </div>

          {/* Right: mock card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <MockCard />
            {/* Disclaimer */}
            <p className="mt-4 text-center text-xs text-muted/60">
              Pattern analysis based on previous papers. Not affiliated with CBSE.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
