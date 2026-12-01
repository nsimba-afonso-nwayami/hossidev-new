"use client";

import ButtonLink from "@/components/ui/ButtonLink";

export default function ChamadaAcao() {
  return (
    <section className="bg-hossidev-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Mensagem */}
          <div className="lg:col-span-8">
            <span className="text-sm font-semibold text-white/70">
              Vamos trabalhar juntos?
            </span>

            <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              A sua próxima grande ideia começa com uma boa solução tecnológica.
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-hossidev-light/80 sm:text-base">
              Conte-nos o que pretende desenvolver. Estamos preparados para
              compreender os seus desafios e encontrar a solução certa para
              o seu negócio.
            </p>
          </div>

          {/* Ações */}
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-start lg:border-l lg:border-white/20 lg:pl-10">
            <ButtonLink href="/contatos" variant="light" size="lg" fullWidth>
              Fale connosco
              <i className="fas fa-arrow-right text-sm" />
            </ButtonLink>

            <ButtonLink
              href="/servicos"
              variant="light-outline"
              size="lg"
              fullWidth
            >
              Conheça os serviços
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
