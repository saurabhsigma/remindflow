import * as React from "react";

import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-[120px] w-full rounded-2xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-emerald-500/60 focus:bg-white/[0.05]",
        className
      )}
      {...props}
    />
  )
);

Textarea.displayName = "Textarea";
