"use client";

import ButtonLink from "@/components/ui/ButtonLink";

export default function CTA() {
  return (
    <section className="bg-hossidev-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Tem um projecto em mente?
            <br className="hidden sm:block" />
            Vamos conversar.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
            Entre em contacto connosco e descubra como podemos ajudar a
            transformar as suas necessidades em soluções tecnológicas
            eficientes e adaptadas ao seu negócio.
          </p>

          <div className="mt-8 flex justify-center">
            <ButtonLink href="/contatos" variant="light" size="lg">
              Fale connosco
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
