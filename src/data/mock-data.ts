import type {
  ActivityItem,
  KpiMetric,
  ProcessRecord,
  Notification,
} from "@/types";

export const KPI_METRICS: KpiMetric[] = [
  {
    id: "scripts-generated",
    label: "Scripts Generated",
    value: 247,
    change: 12.5,
    trend: "up",
    icon: "FileCode2",
  },
  {
    id: "scripts-dev",
    label: "Scripts in Development",
    value: 18,
    change: -3.2,
    trend: "down",
    icon: "Code2",
  },
  {
    id: "prod-deployments",
    label: "Production Deployments",
    value: 42,
    change: 8.1,
    trend: "up",
    icon: "Rocket",
  },
  {
    id: "running-jobs",
    label: "Running Jobs",
    value: 3,
    change: 0,
    trend: "neutral",
    icon: "Loader2",
  },
  {
    id: "pending-hitl",
    label: "Pending HITL Reviews",
    value: 7,
    change: 15.0,
    trend: "up",
    icon: "UserCheck",
  },
  {
    id: "avg-generation",
    label: "Avg Generation Time",
    value: "4.2 min",
    change: -22.4,
    trend: "up",
    icon: "Clock",
  },
  {
    id: "runtime-savings",
    label: "Avg Runtime Savings",
    value: "96.7%",
    change: 2.1,
    trend: "up",
    icon: "Zap",
  },
  {
    id: "success-rate",
    label: "Success Rate",
    value: "94.2%",
    change: 1.8,
    trend: "up",
    icon: "CheckCircle2",
  },
];

export const MIGRATION_PROGRESS_DATA = [
  { month: "Jan", migrated: 12, pending: 45, total: 57 },
  { month: "Feb", migrated: 28, pending: 38, total: 66 },
  { month: "Mar", migrated: 45, pending: 32, total: 77 },
  { month: "Apr", migrated: 67, pending: 28, total: 95 },
  { month: "May", migrated: 89, pending: 22, total: 111 },
  { month: "Jun", migrated: 112, pending: 18, total: 130 },
  { month: "Jul", migrated: 134, pending: 15, total: 149 },
];

export const EXECUTION_TIME_DATA = [
  { process: "Regulatory Reporting", euda: 90, python: 3.2 },
  { process: "Trade Reconciliation", euda: 45, python: 1.8 },
  { process: "Tax Calculation", euda: 120, python: 4.5 },
  { process: "Liquidity Risk", euda: 75, python: 2.1 },
  { process: "AML Reporting", euda: 60, python: 1.5 },
];

export const AGENT_USAGE_DATA = [
  { name: "Code Generator", value: 42, color: "#2563EB" },
  { name: "Test Builder", value: 28, color: "#10B981" },
  { name: "Validator", value: 18, color: "#F59E0B" },
  { name: "Reviewer", value: 12, color: "#8B5CF6" },
];

export const RECENT_PROCESSES: ProcessRecord[] = [
  {
    id: "PROC-2024-001",
    name: "Basel III Capital Reporting",
    type: "Regulatory Reporting",
    status: "completed",
    environment: "Prod",
    lastUpdated: "2 hours ago",
    progress: 100,
    owner: "Sarah Chen",
  },
  {
    id: "PROC-2024-002",
    name: "FX Trade Reconciliation",
    type: "Trade Reconciliation",
    status: "in_progress",
    environment: "Dev",
    lastUpdated: "45 min ago",
    progress: 72,
    owner: "Marcus Williams",
  },
  {
    id: "PROC-2024-003",
    name: "Corporate Tax Accrual",
    type: "Tax Calculation",
    status: "pending_hitl",
    environment: "UAT",
    lastUpdated: "1 hour ago",
    progress: 95,
    owner: "Priya Patel",
  },
  {
    id: "PROC-2024-004",
    name: "LCR Daily Calculation",
    type: "Liquidity Risk",
    status: "in_progress",
    environment: "Dev",
    lastUpdated: "3 hours ago",
    progress: 45,
    owner: "James O'Brien",
  },
  {
    id: "PROC-2024-005",
    name: "SAR Filing Automation",
    type: "AML Reporting",
    status: "failed",
    environment: "Dev",
    lastUpdated: "5 hours ago",
    progress: 30,
    owner: "Elena Rodriguez",
  },
];

export const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: "1",
    title: "Code Generation Complete",
    description: "Basel III Capital Reporting script generated successfully",
    timestamp: "2 min ago",
    type: "generation",
    user: "AI Agent",
  },
  {
    id: "2",
    title: "Deployed to Production",
    description: "FX Trade Reconciliation v2.1 deployed to Prod",
    timestamp: "15 min ago",
    type: "deployment",
    user: "Sarah Chen",
  },
  {
    id: "3",
    title: "HITL Review Requested",
    description: "Corporate Tax Accrual awaiting senior engineer approval",
    timestamp: "1 hour ago",
    type: "review",
    user: "System",
  },
  {
    id: "4",
    title: "Test Suite Passed",
    description: "LCR Daily Calculation — 47/47 tests passed",
    timestamp: "2 hours ago",
    type: "test",
    user: "Test Builder Agent",
  },
  {
    id: "5",
    title: "Pushed to Git",
    description: "feature/proc-2024-004 pushed to origin/dev",
    timestamp: "3 hours ago",
    type: "git",
    user: "Marcus Williams",
  },
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    title: "Generation Complete",
    message: "PROC-2024-001 Python script ready for review",
    timestamp: "2 min ago",
    read: false,
    type: "success",
  },
  {
    id: "2",
    title: "HITL Required",
    message: "Corporate Tax Accrual needs senior approval",
    timestamp: "1 hour ago",
    read: false,
    type: "warning",
  },
  {
    id: "3",
    title: "Test Failed",
    message: "SAR Filing Automation — 2 tests failed in UAT",
    timestamp: "3 hours ago",
    read: true,
    type: "error",
  },
  {
    id: "4",
    title: "New SOP Uploaded",
    message: "Liquidity Risk SOP v3.2 uploaded by James O'Brien",
    timestamp: "5 hours ago",
    read: true,
    type: "info",
  },
];

export const DEFAULT_PYTHON_CODE = `# Generated by PyCreator AI
# Process: Regulatory Reporting - Basel III Capital
# Generated: 2026-07-23

import pandas as pd
import numpy as np
from datetime import datetime
from typing import Dict, List, Optional


class BaselIIICapitalCalculator:
    """Calculates Basel III capital adequacy ratios."""

    def __init__(self, config: Dict):
        self.config = config
        self.risk_weights = config.get("risk_weights", {})
        self.min_cet1_ratio = config.get("min_cet1_ratio", 0.045)

    def calculate_rwa(self, exposures: pd.DataFrame) -> pd.DataFrame:
        """Calculate Risk-Weighted Assets."""
        exposures = exposures.copy()
        exposures["rwa"] = (
            exposures["exposure_amount"]
            * exposures["asset_class"].map(self.risk_weights)
        )
        return exposures

    def calculate_capital_ratios(
        self, rwa: pd.DataFrame, capital: Dict[str, float]
    ) -> Dict[str, float]:
        """Compute CET1, Tier 1, and Total Capital ratios."""
        total_rwa = rwa["rwa"].sum()
        return {
            "cet1_ratio": capital["cet1"] / total_rwa,
            "tier1_ratio": capital["tier1"] / total_rwa,
            "total_capital_ratio": capital["total"] / total_rwa,
        }

    def validate_compliance(self, ratios: Dict[str, float]) -> bool:
        """Validate capital ratios meet regulatory minimums."""
        return ratios["cet1_ratio"] >= self.min_cet1_ratio


def main():
    config = {"min_cet1_ratio": 0.045, "risk_weights": {"sovereign": 0.0, "bank": 0.2}}
    calculator = BaselIIICapitalCalculator(config)

    exposures = pd.DataFrame({
        "asset_class": ["sovereign", "bank", "bank"],
        "exposure_amount": [1_000_000, 500_000, 750_000],
    })

    rwa = calculator.calculate_rwa(exposures)
    capital = {"cet1": 100_000, "tier1": 120_000, "total": 150_000}
    ratios = calculator.calculate_capital_ratios(rwa, capital)

    print(f"CET1 Ratio: {ratios['cet1_ratio']:.2%}")
    print(f"Compliance: {calculator.validate_compliance(ratios)}")


if __name__ == "__main__":
    main()
`;

export const EXECUTION_LOGS = `[2026-07-23 14:32:01] INFO  Starting execution...
[2026-07-23 14:32:01] INFO  Loading configuration from /config/basel3.yaml
[2026-07-23 14:32:01] INFO  Reading input data: exposures_2026Q2.csv
[2026-07-23 14:32:01] INFO  Rows loaded: 12,847
[2026-07-23 14:32:02] INFO  Calculating Risk-Weighted Assets...
[2026-07-23 14:32:02] INFO  RWA calculation complete: $2.4B total
[2026-07-23 14:32:02] INFO  Computing capital ratios...
[2026-07-23 14:32:02] INFO  CET1 Ratio: 12.47% (min: 4.50%)
[2026-07-23 14:32:02] INFO  Tier 1 Ratio: 14.82%
[2026-07-23 14:32:02] INFO  Total Capital Ratio: 16.91%
[2026-07-23 14:32:02] INFO  Compliance check: PASSED
[2026-07-23 14:32:02] INFO  Execution completed in 0.23s
[2026-07-23 14:32:02] INFO  Rows processed: 12,847`;

export const DATA_PREVIEW = [
  { asset_class: "Sovereign", exposure: "$1,000,000", rwa: "$0", weight: "0%" },
  { asset_class: "Bank", exposure: "$500,000", rwa: "$100,000", weight: "20%" },
  { asset_class: "Bank", exposure: "$750,000", rwa: "$150,000", weight: "20%" },
  { asset_class: "Corporate", exposure: "$2,300,000", rwa: "$920,000", weight: "40%" },
  { asset_class: "Retail", exposure: "$890,000", rwa: "$445,000", weight: "50%" },
];

export const SUGGESTED_PROMPTS = [
  "Add error handling for missing columns",
  "Optimize the RWA calculation loop",
  "Generate unit tests for capital ratios",
  "Add logging for audit trail compliance",
  "Refactor to use Polars instead of Pandas",
];

export const AGENT_STEPS = [
  { id: "reading_sop", label: "Reading SOP", status: "completed" as const },
  { id: "extracting_rules", label: "Extracting Business Rules", status: "completed" as const },
  { id: "building_ast", label: "Building AST", status: "completed" as const },
  { id: "generating_python", label: "Generating Python", status: "active" as const },
  { id: "creating_tests", label: "Creating Tests", status: "pending" as const },
  { id: "running_validation", label: "Running Validation", status: "pending" as const },
  { id: "ready", label: "Ready", status: "pending" as const },
];

export const CHART_METRICS = [
  { label: "Execution Time", value: "0.23s" },
  { label: "Rows Processed", value: "12,847" },
  { label: "Memory Usage", value: "48 MB" },
  { label: "CPU Utilization", value: "12%" },
];

export const GIT_CHANGES = [
  { file: "src/basel3_calculator.py", status: "added", lines: "+127" },
  { file: "tests/test_capital_ratios.py", status: "added", lines: "+89" },
  { file: "config/basel3.yaml", status: "modified", lines: "+12 -3" },
  { file: "requirements.txt", status: "modified", lines: "+2" },
];
