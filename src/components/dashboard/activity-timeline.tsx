"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Rocket,
  UserCheck,
  FlaskConical,
  GitBranch,
} from "lucide-react";
import { ChartCard } from "@/components/common/chart-card";
import { RECENT_ACTIVITY } from "@/data/mock-data";
import { cn } from "@/utils/cn";

const typeIcons = {
  generation: Sparkles,
  deployment: Rocket,
  review: UserCheck,
  test: FlaskConical,
  git: GitBranch,
};

const typeColors = {
  generation: "bg-primary/10 text-primary",
  deployment: "bg-success/10 text-success",
  review: "bg-warning/10 text-warning",
  test: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  git: "bg-muted text-muted-foreground",
};

export function ActivityTimeline() {
  return (
    <ChartCard title="Recent Activity" description="Latest platform events">
      <div className="space-y-1">
        {RECENT_ACTIVITY.map((activity, i) => {
          const Icon = typeIcons[activity.type];
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted/30"
            >
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                  typeColors[activity.type]
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {activity.timestamp}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                  {activity.description}
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  by {activity.user}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </ChartCard>
  );
}
