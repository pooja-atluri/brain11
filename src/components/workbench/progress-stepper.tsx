"use client";

import { motion } from "framer-motion";
import { Check, Loader2, Circle } from "lucide-react";
import { cn } from "@/utils/cn";

interface Step {
  id: string;
  label: string;
  status: "completed" | "active" | "pending";
}

interface ProgressStepperProps {
  steps: Step[];
}

export function ProgressStepper({ steps }: ProgressStepperProps) {
  return (
    <div className="space-y-0">
      {steps.map((step, i) => (
        <div key={step.id} className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full",
                step.status === "completed" && "bg-success text-white",
                step.status === "active" && "bg-primary text-white",
                step.status === "pending" && "bg-muted text-muted-foreground"
              )}
            >
              {step.status === "completed" ? (
                <Check className="h-3.5 w-3.5" />
              ) : step.status === "active" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Circle className="h-3 w-3" />
              )}
            </motion.div>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "my-1 h-6 w-0.5",
                  step.status === "completed" ? "bg-success" : "bg-border"
                )}
              />
            )}
          </div>
          <p
            className={cn(
              "pt-0.5 text-xs font-medium",
              step.status === "active" && "text-primary",
              step.status === "completed" && "text-foreground",
              step.status === "pending" && "text-muted-foreground"
            )}
          >
            {step.label}
          </p>
        </div>
      ))}
    </div>
  );
}
