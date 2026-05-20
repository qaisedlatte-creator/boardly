"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={cn("divide-y divide-border", className)}>
      {items.map((item, index) => (
        <div key={index} className="py-5">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className={cn(
              "flex w-full items-start justify-between gap-4 text-left transition-colors",
              openIndex === index ? "text-accent" : "text-foreground hover:text-accent/80"
            )}
          >
            <span className="text-base font-medium leading-snug pr-4">
              {item.question}
            </span>
            <motion.div
              animate={{ rotate: openIndex === index ? 45 : 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="shrink-0 mt-0.5"
            >
              <Plus
                size={18}
                className={cn(
                  "transition-colors",
                  openIndex === index ? "text-accent" : "text-muted"
                )}
              />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="pt-3 text-sm text-muted leading-relaxed">
                  {item.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
