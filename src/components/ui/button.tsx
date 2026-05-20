import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      children,
      ...props
    },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

    const variants = {
      primary:
        "bg-accent text-white hover:bg-accent-hover shadow-sm hover:shadow-md active:scale-[0.98]",
      secondary:
        "bg-surface text-foreground border border-border hover:bg-border/50 active:scale-[0.98]",
      ghost:
        "text-muted hover:text-foreground hover:bg-surface active:scale-[0.98]",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm rounded-lg gap-1.5",
      md: "h-11 px-5 text-sm rounded-[0.625rem] gap-2",
      lg: "h-13 px-7 text-base rounded-[0.625rem] gap-2",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
