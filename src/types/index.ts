export type AppStatus =
  | "idle"
  | "generating"
  | "running_tests"
  | "ready"
  | "error";

export type Environment = "Dev" | "UAT" | "Prod";

export type ProcessType =
  | "Regulatory Reporting"
  | "Trade Reconciliation"
  | "Tax Calculation"
  | "Liquidity Risk"
  | "AML Reporting";

export type AgentStep =
  | "reading_sop"
  | "extracting_rules"
  | "building_ast"
  | "generating_python"
  | "creating_tests"
  | "running_validation"
  | "ready";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface ProcessConfig {
  processType: ProcessType;
  processId: string;
  targetEnv: Environment;
  libraries: string[];
}

export interface UploadedFile {
  id: string;
  name: string;
  type: "sop" | "macro" | "test_data";
  size: number;
  uploadedAt: Date;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: string | number;
  change: number;
  trend: "up" | "down" | "neutral";
  icon: string;
}

export interface ProcessRecord {
  id: string;
  name: string;
  type: ProcessType;
  status: "completed" | "in_progress" | "pending_hitl" | "failed";
  environment: Environment;
  lastUpdated: string;
  progress: number;
  owner: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "generation" | "deployment" | "review" | "test" | "git";
  user: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: "info" | "success" | "warning" | "error";
}

export interface ExecutionResult {
  success: boolean;
  duration: number;
  rowsProcessed: number;
  logs: string;
  dataPreview?: Record<string, unknown>[];
  metrics?: { label: string; value: string }[];
}

export interface CodeVersion {
  id: string;
  version: number;
  code: string;
  createdAt: string;
  author: string;
}
