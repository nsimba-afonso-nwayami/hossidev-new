"use client";

import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";

export default function Sobre() {
  return (
    <section className="bg-hossidev-light py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 lg:gap-16">
        {/* Imagem */}
        <div className="relative h-[350px] overflow-hidden rounded-lg sm:h-[450px]">
          <Image
            src="/img/sobre.jpg"
            alt="Sobre a Hossidev"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-in-out hover:scale-105"
          />
        </div>

        {/* Conteúdo */}
        <div>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">Conheça a </span>
            <span className="text-hossidev-primary">Hossidev</span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-hossidev-dark/80 sm:text-base">
            Somos uma empresa de tecnologia dedicada ao desenvolvimento de
            soluções digitais inovadoras. Ajudamos empresas a transformar
            ideias em realidade através de websites, aplicações e sistemas
            personalizados, combinando criatividade, conhecimento e tecnologia.
          </p>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/80 sm:text-base">
            O nosso compromisso é oferecer soluções eficientes, funcionais e
            adaptadas às necessidades de cada cliente.
          </p>

          <div className="mt-8">
            <ButtonLink href="/sobre" variant="primary" size="md">
              Saiba mais
              <i className="fas fa-arrow-right text-xs" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
