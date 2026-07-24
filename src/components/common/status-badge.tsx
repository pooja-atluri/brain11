"use client";

import type { AppStatus } from "@/types";
import { cn } from "@/utils/cn";

const statusConfig: Record<
  AppStatus,
  { label: string; color: string; dotColor: string }
> = {
  idle: {
    label: "Agent Idle",
    color: "bg-muted text-muted-foreground",
    dotColor: "bg-muted-foreground",
  },
  generating: {
    label: "Generating",
    color: "bg-primary/10 text-primary",
    dotColor: "bg-primary animate-pulse",
  },
  running_tests: {
    label: "Running Tests",
    color: "bg-warning/10 text-warning",
    dotColor: "bg-warning animate-pulse",
  },
  ready: {
    label: "Ready",
    color: "bg-success/10 text-success",
    dotColor: "bg-success",
  },
  error: {
    label: "Error",
    color: "bg-danger/10 text-danger",
    dotColor: "bg-danger",
  },
};

interface StatusBadgeProps {
  status: AppStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium",
        config.color,
        className
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", config.dotColor)} />
      {config.label}
    </div>
  );
}
