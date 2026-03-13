import heroMockup from "@/assets/hero-mockup.png";
import { Download } from "lucide-react";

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
          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-[8px] bg-primary px-8 py-4 text-primary-foreground font-heading font-extrabold text-lg shadow-elevated transition-transform hover:scale-105 active:scale-95"
          >
            <Download className="h-5 w-5" />
            Baixar o app
          </a>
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
