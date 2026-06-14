"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Play, BookOpen, Target, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const nowData = [
  {
    icon: Play,
    title: "Currently Building",
    content: "Advanced AI agents for enterprise security (VEIL) and conversational financial insights (AEGIS).",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: BookOpen,
    title: "Learning",
    content: "Diving deeper into Transformer architectures, multi-agent orchestration, and system optimization.",
    color: "bg-green-500/10 text-green-500",
  },
  {
    icon: Target,
    title: "Current Goals",
    content: "Establishing Tarique Rizwan as a leading brand in the AI space and shipping impactful products.",
    color: "bg-purple-500/10 text-purple-500",
  },
];

export function NowSection() {
  return (
    <section id="now" className="py-24 bg-muted/30 relative overflow-hidden">
        {/* Background Text */}
        <div className="absolute top-0 right-0 text-[20vw] font-black text-primary/5 select-none pointer-events-none translate-x-1/4 -translate-y-1/4">
            NOW
        </div>

      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
            <div className="flex items-center gap-2 text-primary font-bold mb-4">
                <Clock className="w-5 h-5" />
                <span>Last updated: June 2026</span>
            </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">What&apos;s Happening <span className="text-primary">Now.</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A snapshot of my current focus, ongoing learning, and immediate objectives.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {nowData.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none bg-card/50 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.content}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
