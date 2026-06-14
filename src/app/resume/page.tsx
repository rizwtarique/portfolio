"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Download, Printer, Share2, Mail, Phone, Globe, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 no-print">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Curriculum <span className="text-primary">Vitae.</span></h1>
          <p className="text-muted-foreground text-lg">Detailed professional background and academic records.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={handlePrint} variant="outline" className="gap-2 rounded-full">
            <Printer className="w-4 h-4" /> Print PDF
          </Button>
          <Button asChild className="gap-2 rounded-full">
            <a href="/Tarique-Rizwan-Resume.txt" download>
              <Download className="w-4 h-4" /> Download Resume
            </a>
          </Button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border shadow-2xl rounded-3xl overflow-hidden max-w-5xl mx-auto print:shadow-none print:border-none"
      >
        {/* Resume Header */}
        <div className="bg-primary p-8 md:p-12 text-primary-foreground">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-4">Tarique Rizwan</h2>
              <p className="text-xl md:text-2xl font-medium opacity-90 mb-6">AI Engineer • Product Builder • Problem Solver</p>
              <div className="flex flex-wrap gap-4 text-sm opacity-80">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4" /> rizwtarique4@gmail.com
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4" /> +91 7990097502
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> New Delhi, India
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 items-start md:items-end">
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 px-4 py-1 rounded-full">Available for Work</Badge>
                <div className="flex items-center gap-1.5 text-sm opacity-80">
                  <Globe className="w-4 h-4" /> github.com/rizwtarique
                </div>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary rounded-full" />
                Professional Summary
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Forward-thinking Computer Science Engineering student with a passion for building intelligent systems. 
                Expertise in AI Engineering and Product Development, with a proven track record of creating 
                scalable software solutions. Winner of multiple hackathons and recognized as a Google Gemini 
                Student Ambassador. Dedicated to solving complex problems through clean architecture and 
                cutting-edge technology.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary rounded-full" />
                Education
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-xl font-bold">B.Tech Computer Science Engineering</h4>
                    <span className="text-primary font-bold">2025 - 2029</span>
                  </div>
                  <p className="text-muted-foreground font-medium mb-2">Jamia Hamdard University, New Delhi</p>
                  <p className="text-sm text-muted-foreground">Focusing on Artificial Intelligence, Machine Learning, and Distributed Systems.</p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary rounded-full" />
                Core Projects
              </h3>
              <div className="space-y-8">
                <div>
                  <h4 className="text-xl font-bold mb-1">VEIL - AI Security Layer</h4>
                  <p className="text-primary text-sm font-bold mb-3">Founder & Lead Engineer</p>
                  <p className="text-muted-foreground mb-4">
                    Enterprise AI security layer that detects, sanitizes, and protects sensitive information 
                    before it reaches external AI systems. Built with Next.js, OpenAI, and advanced 
                    sanitization algorithms.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">AEGIS - AI Financial Advisor</h4>
                  <p className="text-primary text-sm font-bold mb-3">Lead Developer</p>
                  <p className="text-muted-foreground">
                    Conversational AI platform providing personalized financial insights and guidance. 
                    Integrates multiple data sources to offer a comprehensive financial overview.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-12">
            <section>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary rounded-full" />
                Skills
              </h3>
              <div className="space-y-6">
                <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider mb-3 opacity-70">Technical</h4>
                    <div className="flex flex-wrap gap-2">
                        {["AI Engineering", "Next.js", "TypeScript", "React", "Supabase", "Python", "LLMs", "PostgreSQL"].map(s => (
                            <Badge key={s} variant="secondary" className="rounded-md">{s}</Badge>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider mb-3 opacity-70">Professional</h4>
                    <div className="flex flex-wrap gap-2">
                        {["Leadership", "Product Design", "Problem Solving", "Team Management"].map(s => (
                            <Badge key={s} variant="outline" className="rounded-md">{s}</Badge>
                        ))}
                    </div>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary rounded-full" />
                Achievements
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-sm font-medium">Technozova Cryptography Winner</span>
                </li>
                <li className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-sm font-medium">IronLabs AI Hackathon Winner</span>
                </li>
                <li className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-sm font-medium">Google Gemini Ambassador</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-primary rounded-full" />
                Languages
              </h3>
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <span className="font-medium">English</span>
                <span className="text-muted-foreground text-right italic">Professional</span>
                <span className="font-medium">Hindi</span>
                <span className="text-muted-foreground text-right italic">Native</span>
                <span className="font-medium">Urdu</span>
                <span className="text-muted-foreground text-right italic">Native</span>
                <span className="font-medium">Arabic</span>
                <span className="text-muted-foreground text-right italic">Basic</span>
              </div>
            </section>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
