"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Lock,
  Unlock,
  Download,
  History,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/app-store";
import { useTheme } from "next-themes";

const MonacoEditorComponent = dynamic(
  () => import("@monaco-editor/react").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-[#1e1e1e] text-sm text-gray-400">
        Loading editor...
      </div>
    ),
  }
);

export function MonacoEditorPanel() {
  const { generatedCode, setGeneratedCode, isReadOnly, toggleReadOnly } =
    useAppStore();
  const { resolvedTheme } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "generated_script.py";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div>
          <h3 className="text-sm font-semibold">Generated Python Code</h3>
          <p className="text-xs text-muted-foreground">Edit Code (Live)</p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleReadOnly}
            className="h-8 gap-1.5 text-xs"
          >
            {isReadOnly ? (
              <Lock className="h-3.5 w-3.5" />
            ) : (
              <Unlock className="h-3.5 w-3.5" />
            )}
            {isReadOnly ? "Read Only" : "Editable"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-success" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleDownload}
          >
            <Download className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <History className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 min-h-0"
      >
        <MonacoEditorComponent
          height="100%"
          language="python"
          theme={resolvedTheme === "dark" ? "vs-dark" : "vs-light"}
          value={generatedCode}
          onChange={(value) => !isReadOnly && setGeneratedCode(value || "")}
          options={{
            readOnly: isReadOnly,
            minimap: { enabled: true },
            fontSize: 13,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 12 },
            renderLineHighlight: "all",
            wordWrap: "on",
            tabSize: 4,
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      </motion.div>
    </div>
  );
}
