import * as React from "react";

import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-2xl border border-border bg-white/[0.03] px-4 py-2 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-emerald-500/60 focus:bg-white/[0.05]",
        className
      )}
      {...props}
    />
  )
);

Input.displayName = "Input";
