"use client";

import { motion } from "framer-motion";
import { StatCard } from "@/components/common/stat-card";
import { MigrationChart } from "@/components/dashboard/migration-chart";
import { ExecutionChart } from "@/components/dashboard/execution-chart";
import { AgentUsageChart } from "@/components/dashboard/agent-usage-chart";
import { RecentProcesses } from "@/components/dashboard/recent-processes";
import { ActivityTimeline } from "@/components/dashboard/activity-timeline";
import { KPI_METRICS } from "@/data/mock-data";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold tracking-tight">System Overview</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Real-time metrics across your Python migration pipeline
        </p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPI_METRICS.map((metric, i) => (
          <StatCard key={metric.id} metric={metric} index={i} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MigrationChart />
        </div>
        <AgentUsageChart />
      </div>

      <ExecutionChart />

      {/* Tables Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentProcesses />
        </div>
        <ActivityTimeline />
      </div>
    </div>
  );
}
