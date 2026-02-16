import { Users, Trophy, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "12k+", label: "Usuários ativos" },
  { icon: Trophy, value: "5k+", label: "Receitas publicadas" },
  { icon: TrendingUp, value: "50k+", label: "Receitas favoritadas" },
];

const SocialSection = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-14">
          <p className="font-serif italic text-primary text-sm mb-2">Comunidade</p>
          <h2 className="text-3xl md:text-4xl text-secondary">Uma comunidade que inspira</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 max-w-3xl mx-auto">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="flex flex-col items-center rounded-xl border border-border bg-background p-8 shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-muted text-primary">
                <s.icon className="h-7 w-7" strokeWidth={1.5} />
              </div>
              <span className="text-3xl font-heading font-extrabold text-secondary">{s.value}</span>
              <span className="text-sm text-muted-foreground mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialSection;
