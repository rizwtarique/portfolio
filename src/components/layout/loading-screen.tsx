"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, CheckCircle2 } from "lucide-react";

export function LoadingScreen() {
  const [loading, setLoading] = React.useState(true);
  const [progress, setProgress] = React.useState(0);
  const [logs, setLogs] = React.useState<string[]>([]);

  React.useEffect(() => {
    const fullLogs: readonly string[] = [
      "JORDAN v1.0",
      "Initializing JORDAN...",
      "Connected",
      "Loading Projects...",
      "Loaded",
      "Syncing GitHub...",
      "Synced",
      "Welcome back."
    ];
    
    let currentLogIndex = 0;
    const interval = setInterval(() => {
      const nextLog = fullLogs[currentLogIndex];

      if (typeof nextLog === "string") {
        setLogs(prev => [...prev, nextLog]);
        currentLogIndex++;
        setProgress((currentLogIndex / fullLogs.length) * 100);
      } else {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 500);
      }
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-card border rounded-xl overflow-hidden shadow-2xl">
            <div className="bg-muted px-4 py-2 flex items-center gap-2 border-b">
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-widest opacity-70">System Boot</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-2 min-h-[200px]">
              {logs.map((log, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={index}
                  className="flex items-center gap-2"
                >
                  {log.includes("...") ? (
                    <span className="text-primary animate-pulse">{'>'}</span>
                  ) : (
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                  )}
                  <span className={log.includes("v1.0") ? "font-bold text-primary" : ""}>
                    {log}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="h-1 bg-muted">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
