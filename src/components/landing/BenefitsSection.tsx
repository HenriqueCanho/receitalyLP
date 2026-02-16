import { ChefHat, Heart, ShoppingCart, Apple } from "lucide-react";

const benefits = [
  {
    icon: ChefHat,
    title: "Crie receitas",
    description: "Publique suas criações com ingredientes, modo de preparo e fotos incríveis.",
  },
  {
    icon: Heart,
    title: "Favoritos",
    description: "Salve as receitas que mais gostou e acesse a qualquer momento.",
  },
  {
    icon: ShoppingCart,
    title: "Lista de compras",
    description: "Monte sua lista de ingredientes direto das receitas, sem esquecer nada.",
  },
  {
    icon: Apple,
    title: "Nutrição",
    description: "Acompanhe calorias, proteínas e carboidratos de cada receita.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-14">
          <p className="font-serif italic text-primary text-sm mb-2">Por que usar o Receitaly?</p>
          <h2 className="text-3xl md:text-4xl text-secondary">Tudo que você precisa</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="group rounded-xl border border-border bg-background p-7 shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <b.icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg text-secondary mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
