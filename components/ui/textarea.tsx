"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, invalid, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          "min-h-[120px] w-full rounded-lg border bg-white/5 p-3 text-slate-100 placeholder:text-slate-500",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60",
          "transition-colors resize-y",
          invalid
            ? "border-red-500/60 focus-visible:ring-red-500/60"
            : "border-white/10 focus-visible:border-brand-500/40",
          className
        )}
        {...props}
      />
    );
  }
);
