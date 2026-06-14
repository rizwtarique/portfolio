"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  Home,
  Briefcase,
  FileText,
  MessageSquare,
  Twitter
} from "lucide-react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runCommand(() => router.push("/"))}>
            <Home className="mr-2 h-4 w-4" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/projects"))}>
            <Briefcase className="mr-2 h-4 w-4" />
            <span>Projects</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/resume"))}>
            <FileText className="mr-2 h-4 w-4" />
            <span>Resume</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/contact"))}>
            <Mail className="mr-2 h-4 w-4" />
            <span>Contact</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/jordan"))}>
            <MessageSquare className="mr-2 h-4 w-4" />
            <span>Talk to JORDAN</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Socials">
          <CommandItem onSelect={() => runCommand(() => window.open("https://github.com/rizwtarique", "_blank"))}>
            <Github className="mr-2 h-4 w-4" />
            <span>GitHub</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => window.open("https://linkedin.com/in/tarique-rizwan-a5a721387/", "_blank"))}>
            <Linkedin className="mr-2 h-4 w-4" />
            <span>LinkedIn</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => window.open("https://www.instagram.com/rizw_tariq/", "_blank"))}>
            <Instagram className="mr-2 h-4 w-4" />
            <span>Instagram</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => window.open("https://x.com/rizw_tarique", "_blank"))}>
            <Twitter className="mr-2 h-4 w-4" />
            <span>X / Twitter</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => window.open("mailto:rizwtarique4@gmail.com", "_blank"))}>
            <Mail className="mr-2 h-4 w-4" />
            <span>Email Tarique</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
