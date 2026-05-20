"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const footerLinks = [
  { href: "#", label: "About" },
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms" },
  { href: "mailto:hello@boardly.in", label: "Contact" },
  { href: "#", label: "Refund Policy" },
];

export function Footer() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Wordmark + tagline */}
          <div className="flex flex-col items-center sm:items-start gap-1.5">
            <Link
              href="/"
              className="font-display text-lg text-foreground hover:opacity-75 transition-opacity"
            >
              boardly<span className="text-accent">.</span>
            </Link>
            <span className="text-xs text-muted">
              Built in Kochi, Kerala 🇮🇳
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-muted hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Theme toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 text-muted hover:text-foreground transition-colors rounded-lg hover:bg-surface"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs text-muted/60 max-w-lg mx-auto leading-relaxed">
          Boardly is an independent product. Not affiliated with CBSE, NCERT, or any
          government body. Pattern analysis is based on previous papers and is not a
          guarantee of exam content.
          {/* Analytics: Add Plausible/PostHog script tag here */}
        </p>
      </div>
    </footer>
  );
}
