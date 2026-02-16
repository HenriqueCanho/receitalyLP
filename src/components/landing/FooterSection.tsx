const FooterSection = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <span className="font-heading font-extrabold text-xl text-secondary">Receitaly</span>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Receitaly. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
