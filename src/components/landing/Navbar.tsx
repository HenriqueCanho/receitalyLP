import { Download } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex h-16 items-center justify-between">
        <span className="font-heading font-extrabold text-xl text-secondary">🍳 Receitaly</span>
        <a
          href="#download"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm text-primary-foreground font-heading font-extrabold transition-transform hover:scale-105 active:scale-95"
        >
          <Download className="h-4 w-4" />
          Baixar
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
