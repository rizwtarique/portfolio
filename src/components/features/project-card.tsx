"use client";

import * as React from "react";
import { Github, Star, GitFork, ExternalLink, QrCode } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubRepo } from "@/lib/github";
import Link from "next/link";
import { QRModal } from "./qr-modal";

interface ProjectCardProps {
  repo: GithubRepo;
}

export function ProjectCard({ repo }: ProjectCardProps) {
  const [isQRModalOpen, setIsQRModalOpen] = React.useState(false);

  return (
    <>
      <Card className="flex flex-col h-full bg-card border-primary/5 hover:border-primary/20 transition-all group shadow-sm hover:shadow-md">
        <CardHeader className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <Github className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="flex gap-2">
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => setIsQRModalOpen(true)}
                >
                    <QrCode className="h-4 w-4" />
                </Button>
            </div>
          </div>
          <CardTitle className="text-xl font-bold line-clamp-1">{repo.name}</CardTitle>
          <CardDescription className="line-clamp-2 min-h-[40px] mt-2">
            {repo.description || "No description provided."}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 pt-0 flex-1">
          <div className="flex flex-wrap gap-2 mb-4">
            {repo.language && (
              <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-wider">
                {repo.language}
              </Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex justify-between items-center border-t bg-muted/5">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4" />
              {repo.stargazers_count}
            </div>
            <div className="flex items-center gap-1">
              <GitFork className="w-4 h-4" />
              Last updated {new Date(repo.updated_at).toLocaleDateString()}
            </div>
          </div>
          <Link href={repo.html_url} target="_blank">
            <Button size="icon" variant="ghost" className="rounded-full hover:text-primary">
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
        </CardFooter>
      </Card>

      <QRModal 
        isOpen={isQRModalOpen} 
        onOpenChange={setIsQRModalOpen} 
        url={repo.html_url} 
        title={repo.name} 
      />
    </>
  );
}
