"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble } from "@/components/chat/message-bubble";
import { ProgressStepper } from "@/components/workbench/progress-stepper";
import { useAppStore } from "@/store/app-store";
import { AGENT_STEPS, SUGGESTED_PROMPTS } from "@/data/mock-data";

export function AgentChat() {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const {
    chatMessages,
    addChatMessage,
    isThinking,
    setIsThinking,
    setStatus,
  } = useAppStore();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isThinking]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    addChatMessage({
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    });
    setInput("");
    setIsThinking(true);
    setStatus("generating");

    await new Promise((r) => setTimeout(r, 1500));

    addChatMessage({
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: `I've analyzed your request: "${text.trim()}". I'll update the Python code accordingly — adding proper error handling and optimizing the data pipeline for production use.`,
      timestamp: new Date(),
    });
    setIsThinking(false);
    setStatus("ready");
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">AI Chat Assistant</h3>
        </div>
      </div>

      {/* Agent Reasoning Timeline */}
      <div className="border-b border-border px-4 py-3">
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Agent Reasoning
        </p>
        <ProgressStepper steps={AGENT_STEPS} />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full px-4 py-3">
          <div ref={scrollRef} className="space-y-4">
            {chatMessages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isThinking && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -4, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                      className="h-2 w-2 rounded-full bg-primary/60"
                    />
                  ))}
                </div>
                Agent is thinking...
              </motion.div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Suggested Prompts */}
      <div className="flex flex-wrap gap-1.5 border-t border-border px-4 py-2">
        {SUGGESTED_PROMPTS.slice(0, 3).map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSend(prompt)}
            className="rounded-full bg-muted/60 px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-3 py-2 focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/10">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
            placeholder="Ask the agent to tweak the code..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <Button
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isThinking}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
