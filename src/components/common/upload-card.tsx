"use client";

import { useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, X } from "lucide-react";
import { cn } from "@/utils/cn";

interface UploadCardProps {
  title: string;
  description: string;
  accept?: string;
  fileType: "sop" | "macro" | "test_data";
  files?: { id: string; name: string }[];
  onUpload?: (file: File, type: "sop" | "macro" | "test_data") => void;
  onRemove?: (id: string) => void;
}

export function UploadCard({
  title,
  description,
  accept = ".docx,.xlsm,.csv,.xlsx",
  fileType,
  files = [],
  onUpload,
  onRemove,
}: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && onUpload) onUpload(file, fileType);
    },
    [fileType, onUpload]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && onUpload) onUpload(file, fileType);
    },
    [fileType, onUpload]
  );

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <motion.div
        whileHover={{ scale: 1.01 }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 px-4 py-6 transition-colors hover:border-primary/40 hover:bg-primary/5"
        )}
      >
        <Upload className="mb-2 h-5 w-5 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">Upload</p>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="hidden"
        />
      </motion.div>
      {files.length > 0 && (
        <div className="space-y-1.5">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                <span className="truncate text-xs font-medium">{file.name}</span>
              </div>
              {onRemove && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(file.id);
                  }}
                  className="rounded p-0.5 hover:bg-muted"
                >
                  <X className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
