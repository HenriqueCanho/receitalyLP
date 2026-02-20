import { Link } from "react-router-dom";

const FooterSection = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <span className="font-heading font-extrabold text-xl text-secondary">Receitaly</span>
        <div className="flex flex-col items-center gap-1 sm:items-end">
          <div className="flex gap-4 text-xs text-muted-foreground">
            <Link to="/suporte" className="hover:text-primary transition-colors">Suporte</Link>
            <Link to="/privacidade" className="hover:text-primary transition-colors">Política de Privacidade</Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Receitaly. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
