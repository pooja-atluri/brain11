"use client";

import { motion } from "framer-motion";
import { ScrollText, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EXECUTION_LOGS } from "@/data/mock-data";

const logEntries = EXECUTION_LOGS.split("\n").map((line, i) => ({
  id: i,
  line,
  level: line.includes("ERROR")
    ? "error"
    : line.includes("WARN")
      ? "warn"
      : "info",
}));

export default function LogsPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <ScrollText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">System Logs</h2>
              <p className="text-sm text-muted-foreground">
                Real-time execution and platform logs
              </p>
            </div>
          </div>
          <Button variant="secondary" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>
      </motion.div>

      <div className="rounded-2xl border border-border bg-[#1e1e1e] p-4 font-mono text-xs leading-relaxed">
        {logEntries.map((entry) => (
          <div
            key={entry.id}
            className={`py-0.5 ${
              entry.level === "error"
                ? "text-red-400"
                : entry.level === "warn"
                  ? "text-yellow-400"
                  : "text-gray-400"
            }`}
          >
            {entry.line}
          </div>
        ))}
      </div>
    </div>
  );
}
