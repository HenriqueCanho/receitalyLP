import { Download } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-heading font-extrabold text-xl text-secondary">
          <img src={logo} alt="Receitaly logo" className="h-8 w-8" />
          Receitaly
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/privacidade"
            className={`text-sm font-heading font-extrabold transition-colors ${
              location.pathname === "/privacidade"
                ? "text-primary"
                : "text-muted-foreground hover:text-secondary"
            }`}
          >
            Privacidade
          </Link>
          <Link
            to="/suporte"
            className={`text-sm font-heading font-extrabold transition-colors ${
              location.pathname === "/suporte"
                ? "text-primary"
                : "text-muted-foreground hover:text-secondary"
            }`}
          >
            Suporte
          </Link>
          <a
            href={location.pathname === "/" ? "#download" : "/#download"}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm text-primary-foreground font-heading font-extrabold transition-transform hover:scale-105 active:scale-95"
          >
            <Download className="h-4 w-4" />
            Baixar
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

