"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChartCard } from "@/components/common/chart-card";
import { RECENT_PROCESSES } from "@/data/mock-data";
import { cn } from "@/utils/cn";

const statusStyles = {
  completed: { variant: "success" as const, label: "Completed" },
  in_progress: { variant: "default" as const, label: "In Progress" },
  pending_hitl: { variant: "warning" as const, label: "Pending HITL" },
  failed: { variant: "danger" as const, label: "Failed" },
};

export function RecentProcesses() {
  return (
    <ChartCard title="Recent Processes" description="Latest migration activities">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground">
              <th className="pb-3 pr-4">Process</th>
              <th className="pb-3 pr-4">Type</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3 pr-4">Env</th>
              <th className="pb-3 pr-4">Progress</th>
              <th className="pb-3 pr-4">Owner</th>
              <th className="pb-3">Updated</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_PROCESSES.map((process, i) => {
              const status = statusStyles[process.status];
              return (
                <motion.tr
                  key={process.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border/50 transition-colors hover:bg-muted/30"
                >
                  <td className="py-3.5 pr-4">
                    <div>
                      <p className="text-sm font-medium">{process.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {process.id}
                      </p>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-sm text-muted-foreground">
                    {process.type}
                  </td>
                  <td className="py-3.5 pr-4">
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 text-xs font-medium",
                        process.environment === "Prod"
                          ? "bg-success/10 text-success"
                          : process.environment === "UAT"
                            ? "bg-warning/10 text-warning"
                            : "bg-primary/10 text-primary"
                      )}
                    >
                      {process.environment}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 w-32">
                    <div className="flex items-center gap-2">
                      <Progress value={process.progress} className="h-1.5" />
                      <span className="text-xs text-muted-foreground">
                        {process.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-sm">{process.owner}</td>
                  <td className="py-3.5 text-xs text-muted-foreground">
                    {process.lastUpdated}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </ChartCard>
  );
}
