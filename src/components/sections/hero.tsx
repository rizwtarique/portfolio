"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Download, 
  Mail, 
  MapPin, 
  Sparkles,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";

const profileImageUrl = "https://i.ibb.co/ynvThTxH/output-image-2.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] animate-pulse delay-700" />
      </div>

      <div className="container px-4 mx-auto z-10">
        <div className="grid min-h-[70vh] grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-block"
        >
          <Badge variant="secondary" className="px-4 py-1.5 gap-2 text-sm font-medium rounded-full bg-secondary/50 backdrop-blur-sm border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Available for Work & Collaborations</span>
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6"
        >
          Tarique <span className="text-gradient">Rizwan</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 text-xl md:text-2xl font-medium text-muted-foreground mb-8 lg:justify-start"
        >
          <span>AI Engineer</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span>Product Builder</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span>Problem Solver</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed lg:mx-0"
        >
          From hackathons to real products, I build AI systems that solve meaningful problems.
          Currently crafting the next generation of intelligent software.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12 lg:justify-start"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border text-sm">
            <MapPin className="w-4 h-4 text-primary" />
            New Delhi, India
          </div>
          <Badge variant="outline" className="px-4 py-2 rounded-full text-sm">Open to Internships</Badge>
          <Badge variant="outline" className="px-4 py-2 rounded-full text-sm">Open to Freelance</Badge>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 lg:justify-start"
        >
          <Link href="/projects">
            <Button size="lg" className="rounded-full px-8 h-14 text-lg font-bold gap-2">
              View Projects <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/jordan">
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg font-bold gap-2 border-primary/20 bg-primary/5 hover:bg-primary/10">
              <MessageSquare className="w-5 h-5" />
              Talk To JORDAN
            </Button>
          </Link>
          <Link href="/resume">
            <Button size="lg" variant="ghost" className="rounded-full px-8 h-14 text-lg font-medium gap-2">
              <Download className="w-5 h-5" />
              Resume
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="ghost" className="rounded-full px-8 h-14 text-lg font-medium gap-2">
              <Mail className="w-5 h-5" />
              Contact Me
            </Button>
          </Link>
        </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto flex w-full max-w-[360px] items-center justify-center sm:max-w-[420px] lg:max-w-[460px]"
          >
            <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl dark:bg-primary/30" aria-hidden="true" />
            <div className="relative aspect-square w-full rounded-full border border-black/5 bg-white/70 p-3 shadow-[0_24px_80px_rgba(15,23,42,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-[0_0_80px_rgba(59,130,246,0.24)]">
              <div className="relative h-full w-full overflow-hidden rounded-full border border-black/10 bg-muted shadow-inner dark:border-white/10">
                <Image
                  src={profileImageUrl}
                  alt="Tarique Rizwan profile photo"
                  fill
                  priority
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 420px, 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-primary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
