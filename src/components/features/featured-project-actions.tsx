"use client";

import * as React from "react";
import Link from "next/link";
import { Github, Layout, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QRModal } from "@/components/features/qr-modal";

interface FeaturedProjectActionsProps {
  project: {
    title: string;
    github: string;
    demo: string;
  };
}

export function FeaturedProjectActions({ project }: FeaturedProjectActionsProps) {
  const [isQrOpen, setIsQrOpen] = React.useState(false);

  return (
    <>
      <div className="flex flex-wrap gap-4">
        <Link href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[150px]">
          <Button className="w-full gap-2 rounded-full h-12 text-lg font-bold transition-transform hover:-translate-y-0.5">
            <Layout className="w-4 h-4" /> Live Demo
          </Button>
        </Link>
        <Link href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[150px]">
          <Button variant="outline" className="w-full gap-2 rounded-full h-12 text-lg font-bold hover:border-primary hover:bg-primary/10">
            <Github className="w-4 h-4" /> GitHub
          </Button>
        </Link>
        <Button
          variant="ghost"
          className="gap-2 rounded-full h-12 hover:bg-primary/10 hover:text-primary"
          aria-label={`Show QR code for ${project.title} demo`}
          onClick={() => setIsQrOpen(true)}
        >
          <QrCode className="w-4 h-4" />
        </Button>
      </div>
      <QRModal
        isOpen={isQrOpen}
        onOpenChange={setIsQrOpen}
        url={project.demo}
        title={`${project.title} Demo`}
      />
    </>
  );
}
