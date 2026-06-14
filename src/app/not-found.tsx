"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, Home, MessageSquare } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
          <Search className="w-12 h-12" />
        </div>
        <h1 className="text-6xl font-black mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-4">Looks like JORDAN couldn&apos;t find this page.</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8 text-lg">
          The page you&apos;re looking for may have been moved, deleted, or never existed. 
          Don&apos;t worry, JORDAN is still here to help.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <Link href="/">
          <Button size="lg" className="rounded-full gap-2">
            <Home className="w-4 h-4" /> Return Home
          </Button>
        </Link>
        <Link href="/jordan">
          <Button size="lg" variant="outline" className="rounded-full gap-2">
            <MessageSquare className="w-4 h-4" /> Ask JORDAN
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
