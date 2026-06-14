"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const achievements = [
  {
    year: "2026",
    title: "Google Gemini Student Ambassador",
    organization: "Google",
    description: "Selected to represent Gemini and support AI learning, adoption, and community building.",
    icon: Star,
    color: "text-purple-500",
  },
  {
    year: "2026",
    title: "IronLabs x AI Collective Hackathon Winner",
    organization: "IronLabs x AI Collective",
    description: "Won for building an AI-powered solution with strong product thinking and technical execution.",
    icon: Award,
    color: "text-blue-500",
  },
  {
    year: "2026",
    title: "Technozova Cryptography Winner",
    organization: "Technozova",
    description: "Secured first place in a cryptography challenge focused on security and problem solving.",
    icon: Trophy,
    color: "text-yellow-500",
  },
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 bg-muted/30 overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Achievements <span className="text-primary">Timeline.</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            2026 milestones across AI leadership, hackathons, and cryptography.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-primary/10 bg-card hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm font-bold text-primary">{achievement.year}</div>
                    <div className="h-px flex-1 mx-4 bg-border" />
                    <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center group-hover:scale-110 transition-transform">
                      <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                  <p className="text-primary text-sm font-medium mb-4">{achievement.organization}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {achievement.description}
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
