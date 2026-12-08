"use client";

import Button from "@/components/ui/Button";

export default function FormularioContato() {
  return (
    <section className="bg-hossidev-light py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">Envie-nos uma </span>
            <span className="text-hossidev-primary">mensagem</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Preencha o formulário abaixo com os seus dados e a sua mensagem.
            A nossa equipa entrará em contacto consigo assim que possível.
          </p>
        </div>

        {/* Formulário */}
        <form className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nome"
              className="mb-2 block text-sm font-semibold text-hossidev-dark"
            >
              Nome completo
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Introduza o seu nome"
              className="w-full rounded-lg border border-hossidev-primary/20 bg-white px-4 py-3 text-sm text-hossidev-dark outline-none transition-all placeholder:text-hossidev-dark/40 focus:border-hossidev-primary focus:ring-2 focus:ring-hossidev-primary/10"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-hossidev-dark"
            >
              E-mail
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="exemplo@email.com"
              className="w-full rounded-lg border border-hossidev-primary/20 bg-white px-4 py-3 text-sm text-hossidev-dark outline-none transition-all placeholder:text-hossidev-dark/40 focus:border-hossidev-primary focus:ring-2 focus:ring-hossidev-primary/10"
              required
            />
          </div>

          <div>
            <label
              htmlFor="telefone"
              className="mb-2 block text-sm font-semibold text-hossidev-dark"
            >
              Telefone
            </label>
            <input
              type="tel"
              id="telefone"
              name="telefone"
              placeholder="+244 900 000 000"
              className="w-full rounded-lg border border-hossidev-primary/20 bg-white px-4 py-3 text-sm text-hossidev-dark outline-none transition-all placeholder:text-hossidev-dark/40 focus:border-hossidev-primary focus:ring-2 focus:ring-hossidev-primary/10"
              required
            />
          </div>

          <div>
            <label
              htmlFor="assunto"
              className="mb-2 block text-sm font-semibold text-hossidev-dark"
            >
              Assunto
            </label>
            <input
              type="text"
              id="assunto"
              name="assunto"
              placeholder="Assunto da mensagem"
              className="w-full rounded-lg border border-hossidev-primary/20 bg-white px-4 py-3 text-sm text-hossidev-dark outline-none transition-all placeholder:text-hossidev-dark/40 focus:border-hossidev-primary focus:ring-2 focus:ring-hossidev-primary/10"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="mensagem"
              className="mb-2 block text-sm font-semibold text-hossidev-dark"
            >
              Mensagem
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={6}
              placeholder="Escreva a sua mensagem..."
              className="w-full resize-y rounded-lg border border-hossidev-primary/20 bg-white px-4 py-3 text-sm text-hossidev-dark outline-none transition-all placeholder:text-hossidev-dark/40 focus:border-hossidev-primary focus:ring-2 focus:ring-hossidev-primary/10"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" fullWidth>
              Enviar mensagem
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
