import Navbar from "@/components/landing/Navbar";
import FooterSection from "@/components/landing/FooterSection";

const sections = [
  {
    title: "1. Informações que Coletamos",
    content: (
      <p className="text-muted-foreground leading-relaxed">
        Para proporcionar a melhor experiência possível, o Receitaly pode coletar os seguintes tipos de dados:
      </p>
    ),
    items: [
      { label: "Informações de Cadastro:", text: "Ao criar uma conta, podemos solicitar seu nome, endereço de e-mail e uma foto de perfil (opcional)." },
      { label: "Conteúdo Gerado pelo Usuário:", text: "Receitas, fotos de pratos, comentários e listas de compras que você cria ou compartilha no aplicativo." },
      { label: "Dados de Uso:", text: "Informações sobre como você interage com o app, como receitas visualizadas, usuários seguidos e itens salvos." },
    ],
  },
  {
    title: "2. Como Usamos Suas Informações",
    content: <p className="text-muted-foreground leading-relaxed">Utilizamos seus dados para:</p>,
    items: [
      { text: "Fornecer e personalizar os serviços do aplicativo (ex: mostrar receitas baseadas em quem você segue)." },
      { text: "Permitir a interação social (seguir outros usuários, ver receitas da comunidade)." },
      { text: "Melhorar o desempenho e a usabilidade do aplicativo." },
      { text: "Enviar notificações importantes sobre atualizações ou atividades na sua conta (caso ativado)." },
    ],
  },
  {
    title: "3. Fonte de Dados Nutricionais",
    content: (
      <p className="text-muted-foreground leading-relaxed">
        O Receitaly utiliza dados da <strong className="text-foreground">Tabela Brasileira de Composição de Alimentos (TACO)</strong> para calcular informações nutricionais. Embora nos esforcemos para manter a precisão, esses dados são fornecidos para fins informativos e não substituem o aconselhamento profissional de um nutricionista ou médico.
      </p>
    ),
  },
  {
    title: "4. Compartilhamento de Dados",
    items: [
      { label: "Público:", text: 'Seu perfil (nome e foto) e as receitas que você marcar como "Públicas" poderão ser vistos por outros usuários da comunidade Receitaly.' },
      { label: "Terceiros:", text: "Não vendemos, alugamos ou compartilhamos seus dados pessoais com terceiros para fins de marketing. Podemos utilizar serviços de infraestrutura confiáveis para operar o aplicativo." },
    ],
  },
  {
    title: "5. Segurança",
    content: (
      <p className="text-muted-foreground leading-relaxed">
        Adotamos medidas de segurança adequadas para proteger suas informações contra acesso não autorizado, alteração ou destruição. No entanto, nenhum método de transmissão pela internet ou armazenamento eletrônico é 100% seguro.
      </p>
    ),
  },
  {
    title: "6. Exclusão de Dados",
    content: (
      <p className="text-muted-foreground leading-relaxed">
        Você tem o direito de solicitar a exclusão da sua conta e de todos os seus dados a qualquer momento. Para isso, utilize a opção <strong className="text-foreground">"Excluir Conta"</strong> nas configurações do aplicativo ou entre em contato conosco pelo e-mail abaixo.
      </p>
    ),
  },
  {
    title: "7. Alterações nesta Política",
    content: (
      <p className="text-muted-foreground leading-relaxed">
        Podemos atualizar esta Política de Privacidade periodicamente. Recomendamos que você revise esta página regularmente para estar ciente de quaisquer mudanças.
      </p>
    ),
  },
  {
    title: "8. Contato",
    content: (
      <p className="text-muted-foreground leading-relaxed">
        Se tiver dúvidas ou preocupações sobre esta Política de Privacidade ou sobre como tratamos seus dados, entre em contato conosco:
      </p>
    ),
    items: [
      { label: "Desenvolvedor:", text: "Henrique Motta Canho" },
      { label: "E-mail:", text: "hmcanho@gmail.com", href: "mailto:hmcanho@gmail.com" },
    ],
  },
];

const Privacidade = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="container text-center max-w-2xl mx-auto">
          <p className="font-serif italic text-primary text-sm mb-3">Transparência e cuidado com você</p>
          <h1 className="text-4xl md:text-5xl text-secondary mb-4">Política de Privacidade</h1>
          <p className="text-muted-foreground text-sm">Última atualização: 20 de Fevereiro de 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="container">
          <div className="mx-auto max-w-2xl space-y-10">
            {/* Intro */}
            <p className="text-muted-foreground leading-relaxed text-base border-l-2 border-primary pl-5 py-1">
              A sua privacidade é importante para nós. Esta Política de Privacidade explica como o{" "}
              <strong className="text-foreground">Receitaly</strong> (desenvolvido por Henrique Motta Canho) coleta,
              usa, armazena e protege suas informações ao utilizar nosso aplicativo móvel.
            </p>

            {sections.map((section) => (
              <div key={section.title} className="space-y-3">
                <h2 className="text-lg text-secondary font-heading font-extrabold">{section.title}</h2>
                {section.content}
                {section.items && (
                  <ul className="space-y-2 mt-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex gap-2 text-muted-foreground text-sm leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>
                          {item.label && (
                            <strong className="text-foreground">{item.label} </strong>
                          )}
                          {item.href ? (
                            <a href={item.href} className="text-primary hover:underline">{item.text}</a>
                          ) : (
                            item.text
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};

export default Privacidade;
