"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/common/status-badge";
import { NotificationMenu } from "@/components/common/notification-menu";
import { useAppStore } from "@/store/app-store";
import type { Environment } from "@/types";

export function Topbar() {
  const { status, environment, setEnvironment } = useAppStore();

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card/80 px-6 backdrop-blur-sm">
      <div>
        <h1 className="text-lg font-bold tracking-tight text-foreground">
          PyCreator AI
        </h1>
        <p className="text-xs text-muted-foreground">
          Enterprise Python Migration Platform
        </p>
      </div>

      <div className="flex items-center gap-4">
        <StatusBadge status={status} />

        <Select
          value={environment}
          onValueChange={(v) => setEnvironment(v as Environment)}
        >
          <SelectTrigger className="h-9 w-[100px] rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Dev">Dev</SelectItem>
            <SelectItem value="UAT">UAT</SelectItem>
            <SelectItem value="Prod">Prod</SelectItem>
          </SelectContent>
        </Select>

        <NotificationMenu />

        <Avatar className="h-9 w-9 cursor-pointer ring-2 ring-border transition-all hover:ring-primary/30">
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
