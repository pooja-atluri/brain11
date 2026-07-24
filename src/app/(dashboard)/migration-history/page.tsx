"use client";

import { motion } from "framer-motion";
import { History } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RECENT_PROCESSES } from "@/data/mock-data";

export default function MigrationHistoryPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <History className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Migration History</h2>
            <p className="text-sm text-muted-foreground">
              Track all VBA to Python migration activities
            </p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-3">
        {RECENT_PROCESSES.map((process, i) => (
          <motion.div
            key={process.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-medium">{process.name}</h3>
                <Badge variant="outline" className="text-[10px]">
                  {process.id}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {process.type} • {process.owner} • {process.lastUpdated}
              </p>
            </div>
            <div className="w-32">
              <Progress value={process.progress} className="h-2" />
            </div>
            <Badge
              variant={
                process.status === "completed"
                  ? "success"
                  : process.status === "failed"
                    ? "danger"
                    : "default"
              }
            >
              {process.status.replace("_", " ")}
            </Badge>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
