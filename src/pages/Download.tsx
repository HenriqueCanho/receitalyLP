import { Apple, Play } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Download = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <Link to="/" className="flex items-center gap-3 mb-10">
        <img src={logo} alt="Receitaly logo" className="h-12 w-12" />
        <span className="font-heading font-extrabold text-3xl text-secondary">Receitaly</span>
      </Link>

      <h1 className="text-3xl md:text-4xl font-heading font-extrabold text-secondary text-center mb-3">
        Baixe o Receitaly
      </h1>
      <p className="text-muted-foreground text-center max-w-md mb-10">
        Escolha a loja do seu dispositivo e comece a cozinhar melhor hoje.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        {/* App Store */}
        <a
          href="https://apps.apple.com/br/app/receitaly/id6759400767?l=en-GB"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-3 rounded-xl bg-secondary text-secondary-foreground px-6 py-4 font-heading font-extrabold text-lg transition-transform hover:scale-105 active:scale-95"
        >
          <Apple className="h-6 w-6" />
          App Store
        </a>

        {/* Play Store */}
        <a
          href="https://play.google.com/store/apps/details?id=com.henrique_canho.receitalyapp"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-3 rounded-xl bg-secondary text-secondary-foreground px-6 py-4 font-heading font-extrabold text-lg transition-transform hover:scale-105 active:scale-95"
        >
          <Play className="h-6 w-6" />
          Play Store
        </a>
      </div>

      <Link to="/" className="mt-10 text-sm text-primary font-heading font-extrabold hover:underline">
        ← Voltar ao início
      </Link>
    </div>
  );
};

export default Download;
