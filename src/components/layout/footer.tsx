import Link from "next/link";
import { Github, Linkedin, Instagram, Mail, Twitter } from "lucide-react";

const socialLinks = [
  { name: "GitHub", href: "https://github.com/rizwtarique", icon: Github },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tarique-rizwan-a5a721387/", icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/rizw_tariq/", icon: Instagram },
  { name: "X / Twitter", href: "https://x.com/rizw_tarique", icon: Twitter },
  { name: "Email", href: "mailto:rizwtarique4@gmail.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="bg-background border-t py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
                TR
              </div>
              <span className="font-bold text-lg tracking-tight">
                Tarique Rizwan
              </span>
            </Link>
            <p className="text-muted-foreground max-w-xs text-sm">
              AI Engineer, Product Builder, Problem Solver. Building the future with intelligent systems.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              (c) {new Date().getFullYear()} Tarique Rizwan. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
