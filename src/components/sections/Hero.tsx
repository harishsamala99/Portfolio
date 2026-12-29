import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden border-b border-border/70">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,hsl(var(--primary)/0.12),transparent_18rem)]" />
      <div className="container mx-auto px-6 md:px-10 relative z-10 py-20">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-20 items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 mb-7 animate-fade-up">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
                Software Engineer
              </span>
            </div>

            <h1 className="font-bold tracking-tight text-[clamp(3.25rem,8vw,7.25rem)] leading-[0.92] mb-7 animate-fade-up-delay-1">
              Harish
              <span className="block text-primary">Samala.</span>
            </h1>

            <h2 className="max-w-2xl text-xl md:text-3xl leading-tight font-medium text-foreground mb-5 animate-fade-up-delay-2">
              I build reliable software, intelligent workflows, and polished digital products.
            </h2>

            <p className="max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed mb-9 animate-fade-up-delay-3">
              Python, AI, full-stack development, and cloud engineering—focused on practical solutions that perform in the real world.
            </p>

            <div className="flex flex-wrap items-center gap-3 animate-fade-up-delay-3">
              <Button asChild size="lg" className="rounded-full px-6">
              <a href="#projects">
                View my work
                <ArrowDown className="w-4 h-4" />
              </a>
            </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
              <a href="mailto:samalaharishkumar@gmail.com">
                <Mail className="w-4 h-4" />
                Let's talk
              </a>
            </Button>
              <Button asChild size="lg" variant="ghost" className="rounded-full px-5">
                <a href="/Harish_Samala.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open Harish Samala resume">
                  <Download className="w-4 h-4" />
                  Resume
                </a>
              </Button>
              <div className="flex items-center gap-2 ml-1">
              <a
                href="https://github.com/harishsamala99"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href="https://linkedin.com/in/samala-harish-kumar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative max-w-md ml-auto">
              <div className="absolute -inset-4 rounded-[2rem] border border-primary/20 rotate-3" />
              <div className="relative rounded-[1.75rem] border border-border bg-card p-5 shadow-[0_24px_80px_hsl(var(--foreground)/0.08)]">
                <div className="flex items-center justify-between border-b border-border pb-4 mb-5">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                    <span className="w-2.5 h-2.5 rounded-full border border-border" />
                    <span className="w-2.5 h-2.5 rounded-full border border-border" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">profile.ts</span>
                </div>
                <div className="aspect-[4/3] rounded-2xl bg-secondary/70 flex items-center justify-center border border-border/70">
                  <div className="text-center">
                    <div className="mx-auto mb-4 w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-4xl font-bold tracking-tight">
                      HS
                    </div>
                    <p className="font-mono text-sm text-muted-foreground">
                      <span className="text-primary">const</span> role = "Engineer";
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="rounded-xl border border-border p-4">
                    <p className="text-2xl font-bold">3+</p>
                    <p className="text-xs text-muted-foreground mt-1">Years experience</p>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <p className="text-2xl font-bold">5+</p>
                    <p className="text-xs text-muted-foreground mt-1">Projects shipped</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
