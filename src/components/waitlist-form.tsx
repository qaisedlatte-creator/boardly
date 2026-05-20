"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { waitlistSchema, type WaitlistFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface WaitlistFormProps {
  source?: string;
  className?: string;
}

const gradeOptions = [
  { value: "8", label: "Class 8" },
  { value: "9", label: "Class 9" },
  { value: "10", label: "Class 10" },
  { value: "11", label: "Class 11" },
  { value: "12", label: "Class 12" },
  { value: "parent", label: "I'm a parent" },
];

type FormState = "idle" | "loading" | "success" | "already" | "error";

export function WaitlistForm({ source = "hero-form", className }: WaitlistFormProps) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistSchema),
  });

  const onSubmit = async (data: WaitlistFormData) => {
    setFormState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source }),
      });

      const json = await res.json();

      if (!res.ok) {
        setServerMessage(json.error || "Something went wrong.");
        setFormState("error");
        return;
      }

      setServerMessage(json.message);
      if (json.alreadyRegistered) {
        setFormState("already");
      } else {
        setFormState("success");
        reset();
      }
    } catch {
      setServerMessage("Network error. Please try again.");
      setFormState("error");
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <AnimatePresence mode="wait">
        {formState === "success" || formState === "already" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-3 py-6 px-6 rounded-xl bg-surface border border-border text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5, type: "spring", bounce: 0.4 }}
              className="w-12 h-12 rounded-full bg-accent-muted flex items-center justify-center"
            >
              <CheckCircle2 className="text-accent" size={24} />
            </motion.div>
            <div>
              <p className="font-medium text-foreground text-sm">
                {formState === "already" ? "You're already in!" : "You're on the list."}
              </p>
              <p className="text-xs text-muted mt-1 max-w-xs">{serverMessage}</p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-3"
          >
            {/* Email */}
            <div>
              <Input
                type="email"
                placeholder="your@email.com"
                className="w-full"
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* WhatsApp */}
            <div>
              <Input
                type="tel"
                placeholder="9876543210"
                prefix="+91"
                className="w-full"
                {...register("whatsapp")}
              />
              {errors.whatsapp && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.whatsapp.message}
                </p>
              )}
            </div>

            {/* Grade */}
            <div>
              <div
                className={cn(
                  "relative rounded-[0.625rem] border border-border bg-surface transition-all",
                  "focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-0 focus-within:border-accent"
                )}
              >
                <select
                  className="w-full h-11 px-3.5 bg-transparent text-sm appearance-none cursor-pointer focus:outline-none text-muted"
                  defaultValue=""
                  {...register("grade")}
                >
                  <option value="" disabled>
                    I&apos;m in Class…
                  </option>
                  {gradeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
                  <svg
                    width="12"
                    height="8"
                    viewBox="0 0 12 8"
                    fill="none"
                    className="text-muted"
                  >
                    <path
                      d="M1 1.5L6 6.5L11 1.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              {errors.grade && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.grade.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              disabled={formState === "loading"}
              className="w-full mt-1 bg-accent hover:bg-accent-hover text-white font-medium shadow-lg shadow-accent/20 hover:shadow-accent/30"
            >
              {formState === "loading" ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Joining…
                </>
              ) : (
                "Get Early Access"
              )}
            </Button>

            {/* Server error */}
            {formState === "error" && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-500 text-center flex items-center justify-center gap-1"
              >
                <AlertCircle size={12} />
                {serverMessage}
              </motion.p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
