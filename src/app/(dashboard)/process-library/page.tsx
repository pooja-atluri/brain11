"use client";

import { motion } from "framer-motion";
import { Library, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { RECENT_PROCESSES } from "@/data/mock-data";

export default function ProcessLibraryPage() {
  return (
    <div className="p-6 space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Library className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Process Library</h2>
            <p className="text-sm text-muted-foreground">
              Browse and manage migration process templates
            </p>
          </div>
        </div>
      </motion.div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search processes..." className="pl-10" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {RECENT_PROCESSES.map((process, i) => (
          <motion.div
            key={process.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <h3 className="font-semibold">{process.name}</h3>
              <Badge variant="outline">{process.environment}</Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{process.id}</p>
            <p className="mt-3 text-sm text-muted-foreground">{process.type}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>{process.owner}</span>
              <span>{process.lastUpdated}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
