"use client";

import { ProcessConfig } from "@/components/workbench/process-config";
import { AgentChat } from "@/components/chat/agent-chat";
import { MonacoEditorPanel } from "@/components/editor/monaco-editor";
import { ExecutionTabs } from "@/components/workbench/execution-tabs";

export default function WorkbenchPage() {
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col gap-3 p-4 lg:flex-row">
      {/* Left Panel - Process Configuration */}
      <div className="w-full shrink-0 lg:w-[280px] xl:w-[300px]">
        <ProcessConfig />
      </div>

      {/* Center Panel - AI Chat */}
      <div className="flex min-h-[400px] flex-1 flex-col lg:min-h-0">
        <AgentChat />
      </div>

      {/* Right Panel - Editor + Execution */}
      <div className="flex w-full shrink-0 flex-col gap-3 lg:w-[420px] xl:w-[480px]">
        <div className="min-h-[300px] flex-1 lg:min-h-0">
          <MonacoEditorPanel />
        </div>
        <ExecutionTabs />
      </div>
    </div>
  );
}
