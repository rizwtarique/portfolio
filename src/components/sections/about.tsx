"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Brain, Rocket, Cpu, Code2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const focusAreas = [
  {
    icon: Brain,
    title: "AI Systems",
    description: "Developing intelligent agents and LLM-powered applications that solve real-world complexities.",
  },
  {
    icon: Rocket,
    title: "Product Development",
    description: "Building scalable, user-centric products from scratch with a focus on impact and efficiency.",
  },
  {
    icon: Cpu,
    title: "Automation",
    description: "Architecting automated workflows that streamline processes and eliminate redundant tasks.",
  },
  {
    icon: Code2,
    title: "Full Stack Engineering",
    description: "Crafting robust end-to-end solutions using modern technologies and clean architecture.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              The Mind Behind the <span className="text-primary">Machines.</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am Tarique Rizwan, a Computer Science Engineering student at Jamia Hamdard University. 
                My journey in tech is driven by a profound curiosity for solving challenging problems 
                and transforming abstract ideas into intelligent software products.
              </p>
              <p>
                My approach combines technical depth with product thinking. I don&apos;t just write code; 
                I build systems that understand context, solve pain points, and provide meaningful 
                value to users. Every challenge is an opportunity to build something better.
              </p>
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-card border shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Code2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h4 className="font-bold">Education</h4>
                        <p className="text-sm text-muted-foreground">B.Tech Computer Science Engineering</p>
                    </div>
                </div>
                <p className="text-muted-foreground mb-4">
                    Jamia Hamdard University • Expected Graduation: 2029
                </p>
                <Link href="https://www.jamiahamdard.edu" target="_blank">
                    <Button variant="outline" size="sm" className="gap-2">
                        Visit University <ExternalLink className="w-4 h-4" />
                    </Button>
                </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                  <area.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-2">{area.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
