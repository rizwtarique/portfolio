import { getGithubRepos } from "@/lib/github";
import { Github, ShieldCheck, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { ProjectCard } from "@/components/features/project-card";
import { FeaturedProjectActions } from "@/components/features/featured-project-actions";

const featuredProjects = [
  {
    id: "veil",
    title: "VEIL",
    description: "Enterprise AI security layer that detects, sanitizes, and protects sensitive information before it reaches external AI systems.",
    icon: ShieldCheck,
    color: "from-blue-600 to-cyan-500",
    tags: ["Next.js", "AI Security", "OpenAI", "Enterprise"],
    github: "https://github.com/rizwtarique/VEIL",
    demo: "https://veil-ygs8.vercel.app/",
    problem: "Enterprises fear leaking sensitive PII/PHI data to public LLMs, hindering AI adoption.",
    solution: "A proxy layer that automatically identifies and masks sensitive data using high-performance regex and LLM-based detection.",
    architecture: "Edge-based sanitization pipeline with real-time logging and audit trails.",
    challenges: "Maintaining sub-100ms latency while performing deep content inspection.",
    lessons: "Security at scale requires a balance between strictness and developer experience."
  },
  {
    id: "aegis",
    title: "AEGIS",
    description: "AI-powered financial advisor providing conversational guidance and financial insights.",
    icon: TrendingUp,
    color: "from-emerald-600 to-teal-500",
    tags: ["TypeScript", "FinTech", "RAG", "Automation"],
    github: "https://github.com/rizwtarique/aegis",
    demo: "https://aegis-ten-fawn.vercel.app/",
    problem: "Personal finance is complex; existing tools are either too simple or too overwhelming.",
    solution: "A conversational interface that simplifies financial data and provides actionable growth insights.",
    architecture: "Vector database (Pinecone) with RAG to provide context-aware financial advice.",
    challenges: "Ensuring accuracy in financial calculations and advice.",
    lessons: "Data visualization is key to making financial advice accessible."
  }
];

export default async function ProjectsPage() {
  const repos = await getGithubRepos("rizwtarique");
  const otherRepos = repos.filter(r => 
    !featuredProjects.some(f => f.title.toLowerCase() === r.name.toLowerCase())
  ).slice(0, 8);

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">The <span className="text-primary">Portfolio.</span></h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          A collection of AI-driven products, security layers, and experimental systems built to solve real-world problems.
        </p>
      </div>

      {/* Featured Projects */}
      <div className="space-y-24 mb-32">
        <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="w-10 h-1 bg-primary rounded-full" />
            Featured Systems
        </h2>
        {featuredProjects.map((project, index) => (
          <div key={project.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
            <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
              <div className={`w-full aspect-video rounded-3xl bg-gradient-to-br ${project.color} p-1 mb-8 shadow-2xl overflow-hidden group`}>
                <div className="w-full h-full bg-background rounded-[22px] flex flex-col items-center justify-center p-12 text-center">
                    <project.icon className="w-24 h-24 mb-6 text-primary animate-reveal" />
                    <h3 className="text-4xl font-black mb-4">{project.title}</h3>
                    <p className="text-muted-foreground text-lg mb-8">{project.description}</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {project.tags.map(tag => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                    </div>
                </div>
              </div>
              <FeaturedProjectActions
                project={{
                  title: project.title,
                  github: project.github,
                  demo: project.demo,
                }}
              />
            </div>

            <div className={`space-y-6 ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="problem" className="border rounded-2xl px-6 bg-muted/20">
                  <AccordionTrigger className="text-xl font-bold hover:no-underline py-6">The Problem</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg pb-6">
                    {project.problem}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="solution" className="border rounded-2xl px-6 bg-muted/20">
                  <AccordionTrigger className="text-xl font-bold hover:no-underline py-6">The Solution</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg pb-6">
                    {project.solution}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="architecture" className="border rounded-2xl px-6 bg-muted/20">
                  <AccordionTrigger className="text-xl font-bold hover:no-underline py-6">Architecture</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg pb-6">
                    {project.architecture}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="challenges" className="border rounded-2xl px-6 bg-muted/20">
                  <AccordionTrigger className="text-xl font-bold hover:no-underline py-6">Challenges</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg pb-6">
                    {project.challenges}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="lessons" className="border rounded-2xl px-6 bg-muted/20">
                  <AccordionTrigger className="text-xl font-bold hover:no-underline py-6">Lessons Learned</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg pb-6">
                    {project.lessons}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        ))}
      </div>

      {/* GitHub Projects */}
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
                <h2 className="text-3xl font-bold flex items-center gap-3 mb-2">
                    <span className="w-10 h-1 bg-primary rounded-full" />
                    Other Ecosystem Projects
                </h2>
                <p className="text-muted-foreground">Automatically synced with GitHub Activity.</p>
            </div>
            <Link href="https://github.com/rizwtarique" target="_blank">
                <Button variant="outline" className="gap-2 rounded-full">
                    <Github className="w-4 h-4" /> View All Repositories
                </Button>
            </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherRepos.map((repo) => (
            <ProjectCard key={repo.id} repo={repo} />
          ))}
        </div>
      </div>
    </div>
  );
}
