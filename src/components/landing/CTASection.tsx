import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import logoTransparente from "@/assets/logo-transparente.png";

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
          <Link
            to="/download"
            className="inline-flex items-center gap-2 rounded-[8px] bg-primary px-8 py-4 text-primary-foreground font-heading font-extrabold text-lg transition-transform hover:scale-105 active:scale-95"
          >
            <Download className="h-5 w-5" />
            Baixar o app
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
