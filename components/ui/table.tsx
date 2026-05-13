import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Table({
  className,
  children
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("overflow-x-auto", className)}>{children}</div>;
}

export function TableElement({ children }: { children: ReactNode }) {
  return <table className="min-w-full text-left text-sm">{children}</table>;
}

export function THead({ children }: { children: ReactNode }) {
  return <thead className="text-xs uppercase tracking-[0.18em] text-muted">{children}</thead>;
}

export function TBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-white/6">{children}</tbody>;
}

export function TR({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return <tr className={cn(className)}>{children}</tr>;
}

export function TH({ children }: { children: ReactNode }) {
  return <th className="px-4 py-3 font-medium">{children}</th>;
}

export function TD({ children, className }: { children: ReactNode; className?: string }) {
  return <td className={cn("px-4 py-4 text-slate-200", className)}>{children}</td>;
}
