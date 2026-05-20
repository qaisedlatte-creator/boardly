import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  prefix?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, prefix, ...props }, ref) => {
    if (prefix) {
      return (
        <div className="flex items-center rounded-[0.625rem] border border-border bg-surface focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-0 focus-within:border-accent transition-all overflow-hidden">
          <span className="pl-3.5 pr-2 text-sm text-muted select-none shrink-0">
            {prefix}
          </span>
          <input
            ref={ref}
            className={cn(
              "flex-1 h-11 pr-3.5 bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none",
              className
            )}
            {...props}
          />
        </div>
      );
    }

    return (
      <input
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-[0.625rem] border border-border bg-surface px-3.5 text-sm text-foreground placeholder:text-muted transition-all",
          "focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-0 focus:border-accent",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
