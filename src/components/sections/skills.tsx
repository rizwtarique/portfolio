"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const skills = {
  technical: [
    "AI Engineering", "Agent Development", "Next.js", "React", "TypeScript", 
    "Tailwind CSS", "Supabase", "PostgreSQL", "Full Stack Development", "Automation Systems"
  ],
  professional: [
    "Communication", "Leadership", "Team Management", "Problem Solving", "Product Thinking"
  ],
  languages: [
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Native" },
    { name: "Urdu", level: "Native" },
    { name: "Bhojpuri", level: "Native" },
    { name: "Arabic", level: "Basic" },
    { name: "Spanish", level: "Learning" },
  ]
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-24">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical & Professional <span className="text-primary">Arsenal.</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical capabilities, professional mindset, and linguistic range.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.technical.map((skill) => (
                <Badge key={skill} variant="secondary" className="px-3 py-1 bg-primary/10 hover:bg-primary/20 text-foreground border-none">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-accent/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Professional Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.professional.map((skill) => (
                <Badge key={skill} variant="secondary" className="px-3 py-1 bg-accent/10 hover:bg-accent/20 text-foreground border-none">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-muted-foreground/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-muted-foreground" />
                Languages
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {skills.languages.map((lang) => (
                <div key={lang.name} className="flex items-center justify-between">
                  <span className="font-medium">{lang.name}</span>
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{lang.level}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
