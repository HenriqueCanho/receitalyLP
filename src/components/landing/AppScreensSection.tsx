import { useState } from "react";
import screenHome from "@/assets/screen-home.png";
import screenProcurar from "@/assets/screen-procurar.png";
import screenReceita from "@/assets/screen-receita.png";
import screenComunidade from "@/assets/screen-comunidade.png";
import screenGeladeira from "@/assets/screen-geladeira.png";
import screenConta from "@/assets/screen-conta.png";
import { Home, Search, BookOpen, Users, Refrigerator, UserCircle, ChevronLeft, ChevronRight } from "lucide-react";

const screens = [
  {
    icon: Home,
    title: "Home",
    description:
      "A tela inicial reúne sugestões do Receitaly para inspirar seu dia. Você vê receitas em destaque, novidades e atalhos para explorar rápido o que está em alta. É o ponto de partida para descobrir pratos e salvar seus favoritos.",
    image: screenHome,
  },
  {
    icon: Search,
    title: "Procurar",
    description:
      "Encontre receitas pelo nome, ingredientes ou categorias. A busca traz filtros práticos para refinar resultados e chegar mais rápido no que você quer cozinhar. Ideal quando você já tem uma ideia na cabeça.",
    image: screenProcurar,
  },
  {
    icon: BookOpen,
    title: "Tela da Receita",
    description:
      "Aqui ficam todos os detalhes do prato: lista de ingredientes, porções e modo de preparo. Você consegue acompanhar o passo a passo com clareza e ajustar conforme sua necessidade. É a tela para cozinhar sem complicação.",
    image: screenReceita,
  },
  {
    icon: Users,
    title: "Comunidade",
    description:
      "Descubra o que outras pessoas estão fazendo no Receitaly. Veja receitas populares, perfis e avaliações que ajudam a decidir o que testar. Um espaço para trocar inspirações e conhecer novos criadores.",
    image: screenComunidade,
  },
  {
    icon: Refrigerator,
    title: "Minha Geladeira",
    description:
      "Organize os ingredientes que você já tem em casa. O app sugere receitas compatíveis com o que está disponível, evitando desperdício. É a forma mais prática de planejar o que cozinhar.",
    image: screenGeladeira,
  },
  {
    icon: UserCircle,
    title: "Conta",
    description:
      "Central de controle do seu perfil e preferências. Ajuste dados pessoais, configurações e recursos do app. Tudo para deixar sua experiência mais personalizada.",
    image: screenConta,
  },
];

const AppScreensSection = () => {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i === 0 ? screens.length - 1 : i - 1));
  const next = () => setActive((i) => (i === screens.length - 1 ? 0 : i + 1));

  const screen = screens[active];

  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-16">
          <p className="font-serif italic text-primary text-sm mb-2">Conheça o app</p>
          <h2 className="text-3xl md:text-4xl text-secondary">Tudo o que o Receitaly oferece</h2>
        </div>

        {/* Carousel */}
        <div className="flex flex-col items-center">
          {/* Mobile layout: stacked */}
          <div className="flex flex-col items-center gap-6 md:hidden">
            <img
              src={screen.image}
              alt={`Tela ${screen.title} do Receitaly`}
              className="w-52 rounded-[2rem] object-cover transition-all duration-500"
              loading="lazy"
            />

            <div className="text-center px-4">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-primary">
                <screen.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl text-secondary mb-2">{screen.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{screen.description}</p>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4">
              <button
                onClick={prev}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card transition-all hover:shadow-elevated active:scale-95"
                aria-label="Anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex gap-2">
                {screens.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active ? "w-6 bg-primary" : "w-2 bg-border"
                    }`}
                    aria-label={`Ir para ${screens[i].title}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card transition-all hover:shadow-elevated active:scale-95"
                aria-label="Próximo"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Desktop layout: side by side */}
          <div className="hidden md:flex items-center gap-8 w-full max-w-3xl mx-auto">
            <button
              onClick={prev}
              className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card transition-all hover:shadow-elevated hover:scale-105 active:scale-95"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={screen.image}
              alt={`Tela ${screen.title} do Receitaly`}
              className="flex-shrink-0 w-60 rounded-[2rem] object-cover transition-all duration-500"
              loading="lazy"
            />

            <div className="flex-1 text-left min-w-0">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-primary">
                <screen.icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl text-secondary mb-3">{screen.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{screen.description}</p>

              <div className="flex gap-2 mt-6">
                {screens.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      i === active ? "w-8 bg-primary" : "w-2.5 bg-border hover:bg-muted-foreground/40"
                    }`}
                    aria-label={`Ir para ${screens[i].title}`}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={next}
              className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-card transition-all hover:shadow-elevated hover:scale-105 active:scale-95"
              aria-label="Próximo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppScreensSection;
