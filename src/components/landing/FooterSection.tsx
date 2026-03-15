import { Link } from "react-router-dom";

import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { SOCIAL_LINKS } from "@/components/landing/socialLinks";

const EMAIL = "hmcanho@gmail.com";

const mainLinks = [
  { to: "/", label: "Início" },
  { to: "/download", label: "Baixar o app" },
  { to: "/suporte", label: "Suporte" },
];

const legalLinks = [
  { to: "/privacidade", label: "Política de Privacidade" },
  { href: `mailto:${EMAIL}`, label: "Contato" },
];

const FooterSection = () => {
  return (
    <footer className="border-t border-border/80 bg-muted/30 pb-6 pt-16 lg:pb-8 lg:pt-24">
      <div className="container">
        <div className="md:flex md:items-start md:justify-between">
          <Link to="/" className="flex items-center gap-x-3" aria-label="Receitaly">
            <img src={logo} alt="Receitaly logo" className="h-11 w-11 rounded-xl" />
            <div>
              <span className="block font-heading text-xl font-extrabold text-secondary">Receitaly</span>
              <span className="text-sm text-muted-foreground">Receitas saudáveis em um só lugar</span>
            </div>
          </Link>

          <ul className="mt-6 flex list-none flex-wrap gap-3 md:mt-0">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon;

              return (
                <li key={link.label}>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="h-10 w-10 rounded-full border border-primary/20 bg-background text-primary shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground"
                    asChild
                  >
                    <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                      <Icon className="h-4 w-4" />
                    </a>
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-8 border-t border-border pt-6 md:mt-6 md:pt-8 lg:grid lg:grid-cols-10 lg:gap-x-6">
          <nav className="lg:col-[4/11]">
            <ul className="flex list-none flex-wrap -mx-2 -my-1 lg:justify-end">
              {mainLinks.map((link) => (
                <li key={link.label} className="mx-2 my-1 shrink-0">
                  <Link to={link.to} className="text-sm text-primary underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 lg:col-[4/11] lg:mt-0">
            <ul className="flex list-none flex-wrap -mx-3 -my-1 lg:justify-end">
              {legalLinks.map((link) => (
                <li key={link.label} className="mx-3 my-1 shrink-0">
                  {"to" in link ? (
                    <Link to={link.to} className="text-sm text-muted-foreground underline-offset-4 hover:underline">
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 text-sm leading-6 text-muted-foreground lg:col-[1/4] lg:row-[1/3] lg:mt-0">
            <div>&copy; {new Date().getFullYear()} Receitaly. Todos os direitos reservados.</div>
            <div>Desenvolvido por Henrique Motta Canho.</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
