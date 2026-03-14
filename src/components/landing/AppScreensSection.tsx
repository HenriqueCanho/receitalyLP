import screenHome from "@/assets/screen-home.png";
import screenProcurar from "@/assets/screen-procurar.png";
import screenReceita from "@/assets/screen-receita.png";
import screenComunidade from "@/assets/screen-comunidade.png";
import screenGeladeira from "@/assets/screen-geladeira.png";
import screenConta from "@/assets/screen-conta.png";
import { Home, Search, BookOpen, Users, Refrigerator, UserCircle } from "lucide-react";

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
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-16">
          <p className="font-serif italic text-primary text-sm mb-2">
            Conheça o app
          </p>
          <h2 className="text-3xl md:text-4xl text-secondary">
            Tudo o que o Receitaly oferece
          </h2>
        </div>

        <div className="space-y-24 md:space-y-32">
          {screens.map((screen, i) => {
            const isReversed = i % 2 !== 0;
            return (
              <div
                key={screen.title}
                className={`flex flex-col items-center gap-10 md:gap-16 ${
                  isReversed ? "md:flex-row-reverse" : "md:flex-row"
                } animate-fade-up`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Phone mockup */}
                <div className="flex-shrink-0 flex justify-center md:w-5/12">
                  <div className="relative">
                    <div className="w-56 md:w-64 rounded-[2.5rem] border-[6px] border-secondary/20 bg-secondary/5 p-2 shadow-elevated">
                      <img
                        src={screen.image}
                        alt={`Tela ${screen.title} do Receitaly`}
                        className="w-full rounded-[2rem] object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1 text-center md:text-left">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-primary">
                    <screen.icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl md:text-3xl text-secondary mb-4">
                    {screen.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto md:mx-0">
                    {screen.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AppScreensSection;
