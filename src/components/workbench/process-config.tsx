"use client";

import { motion } from "framer-motion";
import { Rocket, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UploadCard } from "@/components/common/upload-card";
import { StatusBadge } from "@/components/common/status-badge";
import { useAppStore, PROCESS_TYPES, LIBRARY_OPTIONS } from "@/store/app-store";
import { toast } from "sonner";

export function ProcessConfig() {
  const {
    processConfig,
    setProcessConfig,
    uploadedFiles,
    addUploadedFile,
    removeUploadedFile,
    status,
    setStatus,
    setIsExecuting,
  } = useAppStore();

  const handleUpload = (file: File, type: "sop" | "macro" | "test_data") => {
    addUploadedFile({
      id: Date.now().toString(),
      name: file.name,
      type,
      size: file.size,
      uploadedAt: new Date(),
    });
    toast.success(`${file.name} uploaded successfully`);
  };

  const handleGenerate = () => {
    setStatus("generating");
    toast.info("Agentic Brain triggered...");
    setTimeout(() => {
      setStatus("ready");
      toast.success("Python code generated successfully!");
    }, 3000);
  };

  const handleRunTest = () => {
    setStatus("running_tests");
    setIsExecuting(true);
    toast.info("Running test suite...");
    setTimeout(() => {
      setStatus("ready");
      setIsExecuting(false);
      toast.success("All 47 tests passed!");
    }, 2000);
  };

  const sopFiles = uploadedFiles
    .filter((f) => f.type === "sop")
    .map((f) => ({ id: f.id, name: f.name }));
  const macroFiles = uploadedFiles
    .filter((f) => f.type === "macro")
    .map((f) => ({ id: f.id, name: f.name }));
  const testFiles = uploadedFiles
    .filter((f) => f.type === "test_data")
    .map((f) => ({ id: f.id, name: f.name }));

  const toggleLibrary = (lib: string) => {
    const current = processConfig.libraries;
    const updated = current.includes(lib)
      ? current.filter((l) => l !== lib)
      : [...current, lib];
    setProcessConfig({ libraries: updated });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex h-full flex-col rounded-2xl border border-border bg-card"
    >
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold">Process Configuration</h3>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">
            Process Type
          </label>
          <Select
            value={processConfig.processType}
            onValueChange={(v) =>
              setProcessConfig({
                processType: v as typeof processConfig.processType,
              })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PROCESS_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">
            Process ID
          </label>
          <Input
            value={processConfig.processId}
            onChange={(e) => setProcessConfig({ processId: e.target.value })}
            placeholder="PROC-"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">
            Target Environment
          </label>
          <Select
            value={processConfig.targetEnv}
            onValueChange={(v) =>
              setProcessConfig({
                targetEnv: v as typeof processConfig.targetEnv,
              })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Dev">Dev</SelectItem>
              <SelectItem value="UAT">UAT</SelectItem>
              <SelectItem value="Prod">Prod</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <UploadCard
          title="Upload SOP"
          description="200MB per file • DOCX"
          accept=".docx"
          fileType="sop"
          files={sopFiles}
          onUpload={handleUpload}
          onRemove={removeUploadedFile}
        />

        <UploadCard
          title="Upload VBA Macro"
          description="200MB per file • XLSM"
          accept=".xlsm,.xlsx"
          fileType="macro"
          files={macroFiles}
          onUpload={handleUpload}
          onRemove={removeUploadedFile}
        />

        <UploadCard
          title="Upload Test Dataset"
          description="200MB per file • CSV, XLSX"
          accept=".csv,.xlsx"
          fileType="test_data"
          files={testFiles}
          onUpload={handleUpload}
          onRemove={removeUploadedFile}
        />

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">
            Library Selection
          </label>
          <div className="flex flex-wrap gap-1.5">
            {LIBRARY_OPTIONS.map((lib) => (
              <button
                key={lib}
                onClick={() => toggleLibrary(lib)}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  processConfig.libraries.includes(lib)
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {lib}
                {processConfig.libraries.includes(lib) && (
                  <X className="h-3 w-3" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3 border-t border-border p-4">
        <StatusBadge status={status} className="w-full justify-center" />
        <Button
          className="w-full gap-2"
          size="lg"
          onClick={handleGenerate}
        >
          <Rocket className="h-4 w-4" />
          Generate Python Code
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" className="gap-2" onClick={handleRunTest}>
            <Play className="h-4 w-4" />
            Run Test
          </Button>
          <Button variant="secondary" className="gap-2">
            Push to Git
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
