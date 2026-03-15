import heroMockup from "@/assets/hero-mockup.png";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SOCIAL_LINKS } from "@/components/landing/socialLinks";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-muted pb-16 pt-24 md:pt-32 md:pb-24">
      <div className="container flex flex-col items-center gap-12 md:flex-row md:gap-16">
        {/* Text */}
        <div className="flex-1 text-center md:text-left animate-fade-up">
          <p className="mb-3 font-serif italic text-muted-foreground text-sm tracking-wide">
            Culinária saudável ao seu alcance
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-secondary mb-5">
            Suas receitas favoritas,{" "}
            <span className="text-primary">em um só lugar</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto md:mx-0 mb-8">
            Crie, descubra e compartilhe receitas saudáveis com uma comunidade apaixonada por boa comida.
          </p>
          <Button
            asChild
            size="lg"
            className="group relative overflow-hidden pr-16 text-lg font-heading font-extrabold shadow-elevated"
          >
            <a href="#download">
              <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
                Baixar o app
              </span>
              <span className="absolute inset-y-1 right-1 z-10 grid w-10 place-items-center rounded-sm bg-primary-foreground/15 text-primary-foreground transition-all duration-500 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95">
                <Download className="h-5 w-5" />
              </span>
            </a>
          </Button>

          <div className="mt-6 flex flex-col items-center gap-3 md:items-start">
            <p className="text-xs font-heading font-extrabold uppercase tracking-[0.18em] text-primary/80">
              Acompanhe nas redes
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-background/80 text-primary shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-elevated"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mockup */}
        <div className="flex-1 flex justify-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <img
            src={heroMockup}
            alt="Receitaly app mockup"
            className="w-52 md:w-64 drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Decorative blob */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
    </section>
  );
};

export default HeroSection;
