import recipeSalad from "@/assets/recipe-salad.jpg";
import recipeAcai from "@/assets/recipe-acai.jpg";
import recipePasta from "@/assets/recipe-pasta.jpg";
import recipeSmoothie from "@/assets/recipe-smoothie.jpg";
import { Clock, Flame } from "lucide-react";

const recipes = [
  { image: recipeSalad, title: "Salada de Quinoa", time: "15 min", calories: "320 kcal" },
  { image: recipeAcai, title: "Açaí Bowl", time: "10 min", calories: "280 kcal" },
  { image: recipePasta, title: "Pasta al Pomodoro", time: "25 min", calories: "420 kcal" },
  { image: recipeSmoothie, title: "Smoothie Verde", time: "5 min", calories: "180 kcal" },
];

const CommunityRecipesSection = () => {
  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-14">
          <p className="font-serif italic text-primary text-sm mb-2">Explore sabores</p>
          <h2 className="text-3xl md:text-4xl text-secondary">Receitas da Comunidade</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recipes.map((r, i) => (
            <div
              key={r.title}
              className="group overflow-hidden rounded-xl bg-background shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={r.image}
                  alt={r.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-heading font-extrabold text-secondary mb-3">{r.title}</h3>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {r.time}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {r.calories}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityRecipesSection;
