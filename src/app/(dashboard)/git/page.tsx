"use client";

import { motion } from "framer-motion";
import { GitBranch, GitCommit, GitPullRequest } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GIT_CHANGES } from "@/data/mock-data";

const branches = [
  { name: "main", commits: 234, lastPush: "2 days ago", protected: true },
  { name: "dev", commits: 89, lastPush: "15 min ago", protected: false },
  { name: "feature/proc-2024-004", commits: 12, lastPush: "3 hours ago", protected: false },
  { name: "hotfix/basel3-ratio", commits: 3, lastPush: "1 day ago", protected: false },
];

export default function GitPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <GitBranch className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Git Integration</h2>
              <p className="text-sm text-muted-foreground">
                Manage repositories and deployment branches
              </p>
            </div>
          </div>
          <Button className="gap-2">
            <GitPullRequest className="h-4 w-4" />
            Create Pull Request
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold mb-4">Branches</h3>
          <div className="space-y-2">
            {branches.map((branch) => (
              <div
                key={branch.name}
                className="flex items-center justify-between rounded-xl bg-muted/30 px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-primary" />
                  <span className="font-mono text-sm">{branch.name}</span>
                  {branch.protected && (
                    <Badge variant="secondary" className="text-[10px]">
                      protected
                    </Badge>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {branch.commits} commits • {branch.lastPush}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold mb-4">Recent Changes</h3>
          <div className="space-y-2">
            {GIT_CHANGES.map((change) => (
              <div
                key={change.file}
                className="flex items-center justify-between rounded-xl bg-muted/30 px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <GitCommit className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono text-xs">{change.file}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={change.status === "added" ? "success" : "warning"}
                    className="text-[10px]"
                  >
                    {change.status}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {change.lines}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
