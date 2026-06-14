"use client";

import * as React from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Bot, Send, User, Sparkles, RotateCcw, ShieldCheck, Zap, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JORDAN_KB, SUGGESTED_QUESTIONS, getJordanResponse } from "@/data/jordan-kb";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const initialMessages: Message[] = [
  {
    role: "assistant",
    content: "Hi, I am **JORDAN V2**. Ask me about Tarique's projects, education, skills, achievements, availability, or contact details.",
  },
];

const features = [
  { icon: ShieldCheck, title: "Context aware", desc: "Uses conversation history and Tarique's portfolio knowledge." },
  { icon: Zap, title: "Streaming feel", desc: "Responses render progressively with a typing cadence." },
  { icon: Brain, title: "Portfolio expert", desc: "Knows VEIL, AEGIS, education, achievements, and contacts." },
];

function MarkdownMessage({ content }: { content: string }) {
  return (
    <ReactMarkdown
      components={{
        a: ({ href, children }) => (
          <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">
            {children}
          </a>
        ),
        ul: ({ children }) => <ul className="my-2 list-disc space-y-1 pl-5">{children}</ul>,
        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

export default function JordanPage() {
  const [messages, setMessages] = React.useState<Message[]>(initialMessages);
  const [input, setInput] = React.useState("");
  const [isStreaming, setIsStreaming] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const streamTimerRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isStreaming]);

  React.useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  const streamAssistantMessage = (response: string) => {
    setIsStreaming(true);
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    let index = 0;
    streamTimerRef.current = setInterval(() => {
      index += 4;
      setMessages((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.role === "assistant") {
          next[next.length - 1] = { ...last, content: response.slice(0, index) };
        }
        return next;
      });

      if (index >= response.length) {
        if (streamTimerRef.current) clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
        setIsStreaming(false);
      }
    }, 18);
  };

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;

    const userMessage: Message = { role: "user", content: trimmed };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");

    const response = getJordanResponse(trimmed, nextMessages);
    window.setTimeout(() => streamAssistantMessage(response), 250);
  };

  const resetChat = () => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    streamTimerRef.current = null;
    setIsStreaming(false);
    setMessages(initialMessages);
  };

  return (
    <div className="container mx-auto px-4 py-20 md:py-24">
      <div className="grid min-h-[calc(100vh-8rem)] grid-cols-1 gap-8 lg:grid-cols-[360px_1fr]">
        <aside className="space-y-6">
          <div>
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <h1 className="mb-3 text-4xl font-bold tracking-tight">JORDAN <span className="text-primary">V2.</span></h1>
            <p className="text-muted-foreground">
              A fast, portfolio-aware assistant for exploring Tarique Rizwan&apos;s work and availability.
            </p>
          </div>

          <div className="grid gap-3">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-2xl border bg-card p-4">
                <div className="mb-2 flex items-center gap-3">
                  <feature.icon className="h-5 w-5 text-primary" />
                  <h2 className="font-bold">{feature.title}</h2>
                </div>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </aside>

        <Card className="flex min-h-[650px] flex-col overflow-hidden border-primary/20 shadow-2xl">
          <CardHeader className="border-b bg-muted/20 px-4 py-4 sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Bot className="h-6 w-6" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
                </div>
                <div>
                  <CardTitle className="text-lg">JORDAN AI</CardTitle>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Sparkles className="h-3 w-3" />
                    {JORDAN_KB.length} knowledge areas loaded
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="gap-2 rounded-full" onClick={resetChat}>
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </CardHeader>

          <CardContent ref={scrollRef} className="flex-1 overflow-y-auto bg-muted/5 p-4 sm:p-6">
            <div className="mx-auto flex max-w-3xl flex-col gap-5">
              {messages.map((msg, i) => (
                <motion.div
                  key={`${msg.role}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn("flex gap-3", msg.role === "user" ? "justify-end" : "justify-start")}
                >
                  {msg.role === "assistant" && (
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[88%] rounded-3xl px-4 py-3 text-sm leading-relaxed shadow-sm sm:text-base",
                      msg.role === "user"
                        ? "rounded-tr-md bg-primary text-primary-foreground"
                        : "rounded-tl-md border bg-background"
                    )}
                  >
                    {msg.content ? <MarkdownMessage content={msg.content} /> : (
                      <div className="flex gap-1 py-2">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-primary/40" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-primary/40 [animation-delay:0.15s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-primary/40 [animation-delay:0.3s]" />
                      </div>
                    )}
                  </div>
                  {msg.role === "user" && (
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>

          <div className="border-t bg-background p-4 sm:p-6">
            <div className="mx-auto max-w-3xl space-y-4">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <Button
                    key={q}
                    variant="outline"
                    size="sm"
                    className="shrink-0 rounded-full bg-background hover:border-primary hover:bg-primary/10"
                    onClick={() => handleSend(q)}
                    disabled={isStreaming}
                  >
                    {q}
                  </Button>
                ))}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); handleSend(input); }} className="flex gap-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Tarique, VEIL, AEGIS, skills, or contact..."
                  className="h-14 rounded-2xl bg-muted/50 px-5"
                  disabled={isStreaming}
                />
                <Button type="submit" size="icon" className="h-14 w-14 shrink-0 rounded-2xl" disabled={isStreaming || !input.trim()}>
                  <Send className="h-5 w-5" />
                </Button>
              </form>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
