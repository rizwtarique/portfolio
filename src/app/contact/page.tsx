"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  Phone,
  Github,
  Linkedin,
  Instagram,
  QrCode,
  CheckCircle2,
  Loader2,
  Twitter,
  Copy,
  MessageCircle,
} from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { QRModal } from "@/components/features/qr-modal";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Phone must be at least 7 digits.").max(20, "Phone is too long."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
});

type ContactForm = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactForm, string>>;

const contactInfo = [
  { icon: Mail, label: "Email", value: "rizwtarique4@gmail.com", href: "mailto:rizwtarique4@gmail.com", copy: "rizwtarique4@gmail.com" },
  { icon: Phone, label: "Phone", value: "7990097502", href: "tel:+917990097502", copy: "7990097502" },
  { icon: Linkedin, label: "LinkedIn", value: "tarique-rizwan-a5a721387", href: "https://www.linkedin.com/in/tarique-rizwan-a5a721387/", copy: "https://www.linkedin.com/in/tarique-rizwan-a5a721387/" },
  { icon: Github, label: "GitHub", value: "github.com/rizwtarique", href: "https://github.com/rizwtarique", copy: "https://github.com/rizwtarique" },
  { icon: Instagram, label: "Instagram", value: "@rizw_tariq", href: "https://www.instagram.com/rizw_tariq/", copy: "https://www.instagram.com/rizw_tariq/" },
  { icon: Twitter, label: "X / Twitter", value: "@rizw_tarique", href: "https://x.com/rizw_tarique", copy: "https://x.com/rizw_tarique" },
  { icon: MessageCircle, label: "Discord", value: "rizw_tariq", href: "", copy: "rizw_tariq" },
];

const socials = contactInfo.filter((item) => ["GitHub", "LinkedIn", "Instagram", "X / Twitter"].includes(item.label));

export default function ContactPage() {
  const [loading, setLoading] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [qrUrl, setQrUrl] = React.useState("");
  const [qrTitle, setQrTitle] = React.useState("");
  const [isQrOpen, setIsQrOpen] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrors({});

    const formData = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ContactForm;
        nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setLoading(true);

    try {
      if (!isSupabaseConfigured) {
        throw new Error("Supabase is not configured. Add real NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY values.");
      }

      const { error } = await supabase.from("contact_leads").insert([parsed.data]);

      if (error) throw error;

      form.reset();
      setSubmitted(true);
      toast.success("Message sent successfully.");
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const openQR = (url: string, title: string) => {
    setQrUrl(url);
    setQrTitle(title);
    setIsQrOpen(true);
  };

  const copyValue = async (value: string, label: string) => {
    await navigator.clipboard.writeText(value);
    toast.success(`${label} copied.`);
  };

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Let&apos;s <span className="text-primary">Connect.</span></h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Have a challenge for me? Or just want to say hi? I&apos;m always open to new opportunities and collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Card className="border-primary/10 shadow-xl overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold">Message Received!</h3>
                  <p className="text-muted-foreground">
                    Thank you for reaching out. I&apos;ll get back to you as soon as possible.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                      <Input id="name" name="name" placeholder="Tarique Rizwan" aria-invalid={Boolean(errors.name)} className="rounded-xl h-12" />
                      {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                      <Input id="email" name="email" type="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} className="rounded-xl h-12" />
                      {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                    <Input id="phone" name="phone" placeholder="7990097502" aria-invalid={Boolean(errors.phone)} className="rounded-xl h-12" />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Your Message</label>
                    <Textarea id="message" name="message" placeholder="Tell me about your project or inquiry..." aria-invalid={Boolean(errors.message)} className="min-h-[150px] rounded-xl" />
                    {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                  </div>
                  <Button type="submit" disabled={loading} className="w-full h-14 rounded-full text-lg font-bold gap-2">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="space-y-8">
          <div className="grid grid-cols-1 gap-4">
            {contactInfo.map((info) => (
              <Card key={info.label} className="border-none bg-muted/30 hover:bg-primary/5 transition-colors">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="flex min-w-0 flex-1 items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <info.icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">{info.label}</p>
                      <p className="text-base sm:text-lg font-bold break-words">{info.value}</p>
                    </div>
                  </div>
                  {info.href && (
                    <Button asChild variant="ghost" size="icon" className="rounded-full shrink-0" aria-label={`Open ${info.label}`}>
                      <a href={info.href} target={info.href.startsWith("http") ? "_blank" : undefined} rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                        <Send className="w-4 h-4" />
                      </a>
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" className="rounded-full shrink-0" aria-label={`Copy ${info.label}`} onClick={() => copyValue(info.copy, info.label)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  {info.href && (
                    <Button variant="ghost" size="icon" className="rounded-full shrink-0" aria-label={`Show ${info.label} QR code`} onClick={() => openQR(info.href, info.label)}>
                      <QrCode className="w-4 h-4" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <Separator className="my-8" />

          <div>
            <h3 className="text-xl font-bold mb-6">Social Ecosystem</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {socials.map((social) => (
                <div key={social.label} className="relative group">
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col items-center justify-center p-5 rounded-2xl bg-card border hover:border-primary/50 hover:-translate-y-0.5 transition-all">
                    <social.icon className="w-7 h-7 mb-3 group-hover:text-primary transition-colors" />
                    <span className="font-bold text-sm text-center">{social.label}</span>
                  </a>
                  <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" aria-label={`Show ${social.label} QR code`} onClick={() => openQR(social.href, social.label)}>
                    <QrCode className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <QRModal isOpen={isQrOpen} onOpenChange={setIsQrOpen} url={qrUrl} title={qrTitle} />
    </div>
  );
}
