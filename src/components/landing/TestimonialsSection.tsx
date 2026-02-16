import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Camila Souza",
    text: "O Receitaly mudou minha rotina na cozinha! Encontro receitas saudáveis e rápidas todos os dias.",
    stars: 5,
  },
  {
    name: "Lucas Mendes",
    text: "A lista de compras é genial. Nunca mais esqueci um ingrediente no mercado.",
    stars: 5,
  },
  {
    name: "Ana Clara",
    text: "Adoro a comunidade! Compartilhar minhas receitas e receber feedback é incrível.",
    stars: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-14">
          <p className="font-serif italic text-primary text-sm mb-2">Depoimentos</p>
          <h2 className="text-3xl md:text-4xl text-secondary">O que dizem nossos usuários</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="rounded-xl bg-background border border-border p-7 shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-5">"{t.text}"</p>
              <p className="text-sm font-heading font-extrabold text-secondary">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
