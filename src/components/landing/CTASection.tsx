import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import logoTransparente from "@/assets/logo-transparente.png";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section id="download" className="py-20 md:py-28">
      <div className="container">
        <div className="relative mx-auto max-w-2xl rounded-xl bg-secondary p-10 md:p-16 text-center shadow-elevated overflow-hidden">
          <img
            src={logoTransparente}
            alt=""
            className="absolute bottom-4 left-4 w-16 md:w-20 opacity-20 pointer-events-none"
          />
          <h2 className="text-3xl md:text-4xl text-secondary-foreground mb-4">
            Comece a cozinhar melhor hoje
          </h2>
          <p className="text-secondary-foreground/70 mb-8 max-w-md mx-auto">
            Baixe o Receitaly gratuitamente e descubra milhares de receitas saudáveis e deliciosas.
          </p>
          <Button
            asChild
            size="lg"
            className="group relative overflow-hidden pr-16 text-lg font-heading font-extrabold"
          >
            <Link to="/download">
              <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
                Baixar o app
              </span>
              <span className="absolute inset-y-1 right-1 z-10 grid w-10 place-items-center rounded-sm bg-primary-foreground/15 text-primary-foreground transition-all duration-500 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95">
                <Download className="h-5 w-5" />
              </span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
