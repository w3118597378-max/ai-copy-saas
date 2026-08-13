import React from "react";
import { cn } from "./cn";

type AlertVariant = "default" | "success" | "destructive";

const variants: Record<AlertVariant, string> = {
  default: "border-stone-200 bg-[#fffaf4] text-stone-700",
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  destructive: "border-red-200 bg-red-50 text-red-800",
};

export function Alert({
  className,
  variant = "default",
  children,
}: {
  className?: string;
  variant?: AlertVariant;
  children: React.ReactNode;
}) {
  return (
    <div role="alert" className={cn("rounded-lg border px-4 py-3 text-sm", variants[variant], className)}>
      {children}
    </div>
  );
}
