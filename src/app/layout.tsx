import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { ClientLayout } from "@/components/layout/client-layout";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Tarique Rizwan | AI Engineer & Product Builder",
  description: "Founder-level personal platform of Tarique Rizwan, showcasing AI products, engineering ability, and technical depth.",
  keywords: ["AI Engineer", "Product Builder", "Next.js", "TypeScript", "Tarique Rizwan", "VEIL", "AEGIS"],
  authors: [{ name: "Tarique Rizwan" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tarique-rizwan.com",
    title: "Tarique Rizwan | AI Engineer & Product Builder",
    description: "AI Engineer • Product Builder • Problem Solver. Building AI systems that solve meaningful problems.",
    siteName: "Tarique Rizwan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tarique Rizwan | AI Engineer & Product Builder",
    description: "AI Engineer • Product Builder • Problem Solver",
    creator: "@rizw_tariq",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <ClientLayout>
              {children}
            </ClientLayout>
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
