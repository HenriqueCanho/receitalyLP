import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O Receitaly é gratuito?",
    answer:
      "Sim! O Receitaly é totalmente gratuito para baixar e usar. Você pode criar, salvar e compartilhar receitas sem nenhum custo.",
  },
  {
    question: "Como publico minha própria receita?",
    answer:
      "Basta acessar o botão de criar receita no app, adicionar os ingredientes, modo de preparo e uma foto. Sua receita ficará disponível para toda a comunidade.",
  },
  {
    question: "A lista de compras funciona offline?",
    answer:
      "Sim! Depois de montar sua lista, ela fica salva localmente no seu dispositivo e pode ser acessada mesmo sem internet.",
  },
  {
    question: "Como funciona o cálculo nutricional?",
    answer:
      "O Receitaly calcula automaticamente as informações nutricionais com base nos ingredientes e quantidades informados. Você pode ver calorias, proteínas, carboidratos e gorduras de cada receita.",
  },
  {
    question: "Posso seguir outros cozinheiros?",
    answer:
      "Claro! Você pode seguir perfis da comunidade, acompanhar suas novas receitas e interagir com curtidas e comentários.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-14">
          <p className="font-serif italic text-primary text-sm mb-2">
            Dúvidas frequentes
          </p>
          <h2 className="text-3xl md:text-4xl text-secondary">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="mx-auto max-w-2xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl border border-border bg-background px-6 shadow-card transition-shadow hover:shadow-elevated animate-fade-up"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <AccordionTrigger className="text-left text-secondary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
