"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const timelineData = [
  {
    year: "2022",
    title: "Matriculation",
    organization: "Jamia Millia Islamia",
    description: "Completed matriculation with a strong academic foundation.",
  },
  {
    year: "2024",
    title: "Intermediate",
    organization: "Jamia Millia Islamia",
    description: "Completed intermediate studies while building momentum toward computer science and engineering.",
  },
  {
    year: "Current",
    title: "B.Tech Computer Science Engineering",
    organization: "Jamia Hamdard University",
    description: "Expected Graduation: 2029. Focused on AI systems, full-stack engineering, and applied product development.",
  },
];

export function TimelineSection() {
  return (
    <section id="timeline" className="py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Education <span className="text-primary">Timeline.</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A professional view of my academic path and current computer science engineering program.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal gap-8 md:gap-0 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full md:w-5/12 ml-12 md:ml-0">
                  <div className={`p-6 rounded-2xl bg-card border shadow-sm hover:border-primary/30 transition-colors ${
                    index % 2 === 0 ? "text-left" : "text-left md:text-right"
                  }`}>
                    <span className="text-primary font-bold text-lg mb-1 inline-flex items-center gap-2">
                      <GraduationCap className="w-5 h-5" />
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    <p className="text-sm font-medium text-muted-foreground mb-4">{item.organization}</p>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>

                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-background border-4 border-primary z-10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                </div>

                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
