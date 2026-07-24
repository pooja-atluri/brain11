"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  EXECUTION_LOGS,
  DATA_PREVIEW,
  CHART_METRICS,
  GIT_CHANGES,
} from "@/data/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const chartData = [
  { name: "CET1", value: 12.47 },
  { name: "Tier 1", value: 14.82 },
  { name: "Total", value: 16.91 },
  { name: "Leverage", value: 5.23 },
];

export function ExecutionTabs() {
  return (
    <div className="rounded-2xl border border-border bg-card">
      <Tabs defaultValue="logs" className="w-full">
        <div className="border-b border-border px-4 pt-3">
          <p className="mb-2 text-sm font-semibold">Execution Result</p>
          <TabsList className="h-9 w-full justify-start bg-transparent p-0 gap-1">
            {[
              "Terminal Logs",
              "Data Preview",
              "Charts",
              "Metrics",
              "Git Changes",
              "Artifacts",
            ].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab.toLowerCase().replace(/ /g, "-")}
                className="rounded-lg px-3 py-1.5 text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="terminal-logs" className="m-0 p-4">
          <ScrollArea className="h-[180px]">
            <pre className="font-mono text-xs leading-relaxed text-muted-foreground whitespace-pre-wrap">
              {EXECUTION_LOGS}
            </pre>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="data-preview" className="m-0 p-4">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-2 pr-4 font-medium">Asset Class</th>
                  <th className="pb-2 pr-4 font-medium">Exposure</th>
                  <th className="pb-2 pr-4 font-medium">RWA</th>
                  <th className="pb-2 font-medium">Weight</th>
                </tr>
              </thead>
              <tbody>
                {DATA_PREVIEW.map((row, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-2 pr-4 font-medium">{row.asset_class}</td>
                    <td className="py-2 pr-4">{row.exposure}</td>
                    <td className="py-2 pr-4">{row.rwa}</td>
                    <td className="py-2">{row.weight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="charts" className="m-0 p-4">
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="metrics" className="m-0 p-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CHART_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-muted/40 p-3 text-center"
              >
                <p className="text-lg font-bold text-primary">{metric.value}</p>
                <p className="text-xs text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="git-changes" className="m-0 p-4">
          <div className="space-y-2">
            {GIT_CHANGES.map((change) => (
              <div
                key={change.file}
                className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                      change.status === "added"
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {change.status}
                  </span>
                  <span className="font-mono text-xs">{change.file}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {change.lines}
                </span>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="artifacts" className="m-0 p-4">
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2">
              <span>basel3_report_2026Q2.pdf</span>
              <span className="text-xs">2.4 MB</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2">
              <span>validation_results.json</span>
              <span className="text-xs">12 KB</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2">
              <span>audit_trail.log</span>
              <span className="text-xs">48 KB</span>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
