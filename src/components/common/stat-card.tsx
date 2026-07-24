"use client";

import { motion } from "framer-motion";
import {
  FileCode2,
  Code2,
  Rocket,
  Loader2,
  UserCheck,
  Clock,
  Zap,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Minus,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/utils/cn";
import type { KpiMetric } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  FileCode2,
  Code2,
  Rocket,
  Loader2,
  UserCheck,
  Clock,
  Zap,
  CheckCircle2,
};

interface StatCardProps {
  metric: KpiMetric;
  index?: number;
}

export function StatCard({ metric, index = 0 }: StatCardProps) {
  const Icon = iconMap[metric.icon] || FileCode2;
  const TrendIcon =
    metric.trend === "up"
      ? TrendingUp
      : metric.trend === "down"
        ? TrendingDown
        : Minus;

  const isPositiveChange =
    metric.trend === "up"
      ? metric.change > 0
      : metric.trend === "down"
        ? metric.change < 0
        : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.02, y: -2 }}
    >
      <Card className="group relative overflow-hidden border-border/60 bg-card transition-shadow duration-300 hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
              <Icon className="h-5 w-5" />
            </div>
            <div
              className={cn(
                "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                isPositiveChange
                  ? "bg-success/10 text-success"
                  : metric.change === 0
                    ? "bg-muted text-muted-foreground"
                    : "bg-danger/10 text-danger"
              )}
            >
              <TrendIcon className="h-3 w-3" />
              {Math.abs(metric.change)}%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold tracking-tight text-foreground">
              {metric.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
          </div>
          <div className="mt-3 flex items-end gap-0.5">
            {[8, 14, 10, 18, 12, 16, 9, 20, 11, 15, 13, 17].map((h, i) => (
              <div
                key={i}
                className={cn(
                  "w-1.5 rounded-full bg-primary/20 transition-all group-hover:bg-primary/30",
                  i < 8 ? "bg-primary/40" : ""
                )}
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
