import { Download, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = (path: string) =>
    `text-sm font-heading font-extrabold transition-colors ${
      location.pathname === path
        ? "text-primary"
        : "text-muted-foreground hover:text-secondary"
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-heading font-extrabold text-xl text-secondary">
          <img src={logo} alt="Receitaly logo" className="h-8 w-8" />
          Receitaly
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/privacidade" className={navLinkClass("/privacidade")}>Privacidade</Link>
          <Link to="/suporte" className={navLinkClass("/suporte")}>Suporte</Link>
          <a
            href={location.pathname === "/" ? "#download" : "/#download"}
            className="inline-flex items-center gap-2 rounded-[6px] bg-primary px-5 py-2.5 text-sm text-primary-foreground font-heading font-extrabold transition-transform hover:scale-105 active:scale-95"
          >
            <Download className="h-4 w-4" />
            Baixar
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground"
          aria-label="Abrir menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md animate-fade-in">
          <div className="container flex flex-col gap-4 py-6">
            <Link to="/privacidade" className={navLinkClass("/privacidade")} onClick={() => setIsOpen(false)}>
              Privacidade
            </Link>
            <Link to="/suporte" className={navLinkClass("/suporte")} onClick={() => setIsOpen(false)}>
              Suporte
            </Link>
            <a
              href={location.pathname === "/" ? "#download" : "/#download"}
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-primary px-5 py-3 text-sm text-primary-foreground font-heading font-extrabold transition-transform hover:scale-105 active:scale-95"
            >
              <Download className="h-4 w-4" />
              Baixar
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
