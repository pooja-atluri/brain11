import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AppStatus,
  ChatMessage,
  CodeVersion,
  Environment,
  ExecutionResult,
  ProcessConfig,
  ProcessType,
  UploadedFile,
} from "@/types";
import { DEFAULT_PYTHON_CODE } from "@/data/mock-data";

interface AppState {
  // App status
  status: AppStatus;
  setStatus: (status: AppStatus) => void;

  // Sidebar
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;

  // Process config
  processConfig: ProcessConfig;
  setProcessConfig: (config: Partial<ProcessConfig>) => void;

  // Files
  uploadedFiles: UploadedFile[];
  addUploadedFile: (file: UploadedFile) => void;
  removeUploadedFile: (id: string) => void;

  // Code
  generatedCode: string;
  setGeneratedCode: (code: string) => void;
  isReadOnly: boolean;
  toggleReadOnly: () => void;
  codeVersions: CodeVersion[];
  addCodeVersion: (version: CodeVersion) => void;

  // Chat
  chatMessages: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;
  isThinking: boolean;
  setIsThinking: (thinking: boolean) => void;

  // Execution
  executionResult: ExecutionResult | null;
  setExecutionResult: (result: ExecutionResult | null) => void;
  isExecuting: boolean;
  setIsExecuting: (executing: boolean) => void;

  // Environment
  environment: Environment;
  setEnvironment: (env: Environment) => void;

  // Theme preference
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      status: "idle",
      setStatus: (status) => set({ status }),

      sidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      processConfig: {
        processType: "Regulatory Reporting",
        processId: "PROC-2024-006",
        targetEnv: "Dev",
        libraries: ["pandas", "numpy", "openpyxl"],
      },
      setProcessConfig: (config) =>
        set((state) => ({
          processConfig: { ...state.processConfig, ...config },
        })),

      uploadedFiles: [],
      addUploadedFile: (file) =>
        set((state) => ({
          uploadedFiles: [...state.uploadedFiles, file],
        })),
      removeUploadedFile: (id) =>
        set((state) => ({
          uploadedFiles: state.uploadedFiles.filter((f) => f.id !== id),
        })),

      generatedCode: DEFAULT_PYTHON_CODE,
      setGeneratedCode: (code) => set({ generatedCode: code }),
      isReadOnly: false,
      toggleReadOnly: () =>
        set((state) => ({ isReadOnly: !state.isReadOnly })),
      codeVersions: [
        {
          id: "v1",
          version: 1,
          code: DEFAULT_PYTHON_CODE,
          createdAt: "2026-07-23 14:30",
          author: "AI Agent",
        },
      ],
      addCodeVersion: (version) =>
        set((state) => ({
          codeVersions: [...state.codeVersions, version],
        })),

      chatMessages: [
        {
          id: "welcome",
          role: "assistant",
          content:
            "Hello! I'm your PyCreator AI assistant. Upload your SOP and VBA macro, and I'll help you migrate to production-ready Python code. What would you like to work on?",
          timestamp: new Date(),
        },
      ],
      addChatMessage: (message) =>
        set((state) => ({
          chatMessages: [...state.chatMessages, message],
        })),
      clearChat: () => set({ chatMessages: [] }),
      isThinking: false,
      setIsThinking: (thinking) => set({ isThinking: thinking }),

      executionResult: {
        success: true,
        duration: 0.23,
        rowsProcessed: 12847,
        logs: "",
      },
      setExecutionResult: (result) => set({ executionResult: result }),
      isExecuting: false,
      setIsExecuting: (executing) => set({ isExecuting: executing }),

      environment: "Dev",
      setEnvironment: (env) => set({ environment: env }),

      theme: "light",
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "pycreator-storage",
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
        processConfig: state.processConfig,
      }),
    }
  )
);

export const PROCESS_TYPES: ProcessType[] = [
  "Regulatory Reporting",
  "Trade Reconciliation",
  "Tax Calculation",
  "Liquidity Risk",
  "AML Reporting",
];

export const LIBRARY_OPTIONS = [
  "pandas",
  "polars",
  "numpy",
  "openpyxl",
  "xlsxwriter",
  "sqlalchemy",
  "pyarrow",
];
