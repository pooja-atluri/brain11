"use client";

import { motion } from "framer-motion";
import { Bot, Sparkles, FlaskConical, Shield, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AGENT_USAGE_DATA } from "@/data/mock-data";

const agents = [
  {
    name: "Code Generator",
    description: "Converts VBA/Excel logic into production-ready Python with type hints and docstrings",
    icon: Sparkles,
    status: "active",
    tasksCompleted: 142,
    color: "bg-primary/10 text-primary",
  },
  {
    name: "Test Builder",
    description: "Generates comprehensive unit and integration tests with banking-specific fixtures",
    icon: FlaskConical,
    status: "active",
    tasksCompleted: 89,
    color: "bg-success/10 text-success",
  },
  {
    name: "Validator",
    description: "Validates generated code against SOP business rules and regulatory requirements",
    icon: Shield,
    status: "active",
    tasksCompleted: 67,
    color: "bg-warning/10 text-warning",
  },
  {
    name: "Reviewer",
    description: "Performs HITL review, code quality analysis, and security vulnerability scanning",
    icon: Eye,
    status: "idle",
    tasksCompleted: 34,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  },
];

export default function AgentsPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Agents</h2>
            <p className="text-sm text-muted-foreground">
              Manage and monitor your AI migration agents
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {agents.map((agent, i) => {
          const Icon = agent.icon;
          const usage = AGENT_USAGE_DATA.find((u) =>
            u.name.includes(agent.name.split(" ")[0])
          );
          return (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${agent.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <Badge variant={agent.status === "active" ? "success" : "secondary"}>
                  {agent.status}
                </Badge>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{agent.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {agent.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {agent.tasksCompleted} tasks completed
                </span>
                {usage && (
                  <span className="font-medium text-primary">{usage.value}% usage</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
