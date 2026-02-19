import { useState } from "react";
import { Mail, MessageCircle, Send, CheckCircle } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import FooterSection from "@/components/landing/FooterSection";

const WHATSAPP_NUMBER = "5514998921725";
const EMAIL = "hmcanho@gmail.com";

const Suporte = () => {
  const [form, setForm] = useState({ nome: "", email: "", assunto: "", mensagem: "" });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.assunto || "Suporte Receitaly");
    const body = encodeURIComponent(
      `Nome: ${form.nome}\nEmail: ${form.email}\n\nMensagem:\n${form.mensagem}`
    );
    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, "_blank");
    setEnviado(true);
    setTimeout(() => setEnviado(false), 5000);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Preciso de ajuda com o Receitaly.")}`;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container text-center max-w-2xl mx-auto">
          <p className="font-serif italic text-primary text-sm mb-3">Estamos aqui para ajudar</p>
          <h1 className="text-4xl md:text-5xl text-secondary mb-4">Suporte Receitaly</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Teve algum problema, dúvida ou sugestão? Fale com a gente pelo canal que preferir.
          </p>
        </div>
      </section>

      {/* Cards de contato */}
      <section className="pb-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 rounded-xl border border-border bg-background p-8 shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[hsl(var(--primary)/0.12)] transition-colors group-hover:bg-[hsl(var(--primary)/0.2)]">
                <MessageCircle className="h-7 w-7 text-primary" strokeWidth={1.5} />
              </div>
              <div className="text-center">
                <h3 className="text-secondary text-lg mb-1">WhatsApp</h3>
                <p className="text-muted-foreground text-sm mb-3">Resposta rápida, geralmente em minutos.</p>
                <span className="text-primary font-heading font-extrabold text-sm">
                  Iniciar conversa →
                </span>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              className="group flex flex-col items-center gap-4 rounded-xl border border-border bg-background p-8 shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[hsl(var(--primary)/0.12)] transition-colors group-hover:bg-[hsl(var(--primary)/0.2)]">
                <Mail className="h-7 w-7 text-primary" strokeWidth={1.5} />
              </div>
              <div className="text-center">
                <h3 className="text-secondary text-lg mb-1">E-mail</h3>
                <p className="text-muted-foreground text-sm mb-3">Para dúvidas detalhadas ou feedbacks.</p>
                <span className="text-primary font-heading font-extrabold text-sm">
                  {EMAIL}
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section className="pb-24">
        <div className="container">
          <div className="mx-auto max-w-xl rounded-xl border border-border bg-background p-8 md:p-10 shadow-card">
            <h2 className="text-2xl text-secondary mb-1">Enviar mensagem</h2>
            <p className="text-muted-foreground text-sm mb-8">
              Preencha o formulário abaixo e entraremos em contato em breve.
            </p>

            {enviado ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <CheckCircle className="h-12 w-12 text-primary" strokeWidth={1.5} />
                <p className="text-secondary font-heading font-extrabold text-lg">Mensagem enviada!</p>
                <p className="text-muted-foreground text-sm">
                  Seu cliente de e-mail foi aberto com a mensagem pré-preenchida.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-heading font-extrabold text-secondary uppercase tracking-wide">
                      Nome
                    </label>
                    <input
                      name="nome"
                      required
                      value={form.nome}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      className="h-11 rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-heading font-extrabold text-secondary uppercase tracking-wide">
                      E-mail
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      className="h-11 rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-heading font-extrabold text-secondary uppercase tracking-wide">
                    Assunto
                  </label>
                  <select
                    name="assunto"
                    value={form.assunto}
                    onChange={handleChange}
                    required
                    className="h-11 rounded-lg border border-border bg-background px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                  >
                    <option value="">Selecione um assunto</option>
                    <option>Problema técnico</option>
                    <option>Dúvida sobre o app</option>
                    <option>Sugestão de melhoria</option>
                    <option>Parceria ou negócio</option>
                    <option>Outro</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-heading font-extrabold text-secondary uppercase tracking-wide">
                    Mensagem
                  </label>
                  <textarea
                    name="mensagem"
                    required
                    rows={5}
                    value={form.mensagem}
                    onChange={handleChange}
                    placeholder="Descreva sua dúvida ou problema..."
                    className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-primary-foreground font-heading font-extrabold text-sm transition-transform hover:scale-[1.02] active:scale-95"
                >
                  <Send className="h-4 w-4" />
                  Enviar mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};

export default Suporte;
