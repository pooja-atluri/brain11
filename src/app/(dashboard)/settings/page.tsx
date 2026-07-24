"use client";

import { motion } from "framer-motion";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ThemeSwitcher } from "@/components/common/theme-switcher";
import { useAppStore } from "@/store/app-store";

export default function SettingsPage() {
  const { environment, setEnvironment } = useAppStore();

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Settings className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Settings</h2>
            <p className="text-sm text-muted-foreground">
              Configure your PyCreator AI workspace
            </p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-6">
        <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <h3 className="font-semibold">Profile</h3>
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">
                Display Name
              </label>
              <Input defaultValue="Sarah Chen" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">
                Email
              </label>
              <Input defaultValue="sarah.chen@bank.com" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">
                Role
              </label>
              <Input defaultValue="Senior Engineer" disabled />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <h3 className="font-semibold">Environment</h3>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">
              Default Environment
            </label>
            <Select
              value={environment}
              onValueChange={(v) =>
                setEnvironment(v as typeof environment)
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
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <h3 className="font-semibold">Appearance</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground">
                Switch between light and dark mode
              </p>
            </div>
            <ThemeSwitcher />
          </div>
        </section>

        <Button>Save Changes</Button>
      </div>
    </div>
  );
}
