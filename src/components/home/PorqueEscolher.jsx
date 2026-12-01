"use client";

import ButtonLink from "@/components/ui/ButtonLink";

const vantagens = [
  {
    titulo: "Soluções personalizadas",
    descricao:
      "Analisamos as necessidades de cada cliente e desenvolvemos soluções adequadas à realidade e aos objetivos do seu negócio.",
    icone: "fas fa-layer-group",
  },
  {
    titulo: "Experiência e competência",
    descricao:
      "Combinamos conhecimento técnico e experiência prática para entregar projetos bem estruturados e funcionais.",
    icone: "fas fa-user-tie",
  },
  {
    titulo: "Inovação e qualidade",
    descricao:
      "Utilizamos tecnologias atuais e boas práticas para criar soluções eficientes, seguras e preparadas para crescer.",
    icone: "fas fa-lightbulb",
  },
  {
    titulo: "Acompanhamento contínuo",
    descricao:
      "Estamos presentes em todas as etapas do projeto, desde o planeamento até à implementação e assistência.",
    icone: "fas fa-headset",
  },
];

export default function PorqueEscolher() {
  return (
    <section className="bg-hossidev-light py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Apresentação */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              <span className="text-hossidev-dark">
                Tecnologia com propósito,
              </span>{" "}
              <span className="text-hossidev-primary">
                resultados com valor.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-hossidev-dark/75 sm:text-base">
              Escolher a Hossidev é contar com uma equipa comprometida em
              compreender os seus desafios e transformá-los em soluções
              tecnológicas que fazem a diferença.
            </p>

            <div className="mt-8">
              <ButtonLink href="/sobre" variant="outline" size="md">
                Conheça a nossa empresa
                <i className="fas fa-arrow-right text-xs" />
              </ButtonLink>
            </div>
          </div>

          {/* Diferenciais */}
          <div className="lg:col-span-7">
            <div className="border-t border-hossidev-dark/15">
              {vantagens.map((vantagem) => (
                <div
                  key={vantagem.titulo}
                  className="group flex gap-5 border-b border-hossidev-dark/15 py-6 sm:gap-7 sm:py-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-hossidev-primary transition-colors duration-300 group-hover:bg-hossidev-primary group-hover:text-white">
                    <i className={`${vantagem.icone} text-lg`} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-base font-bold text-hossidev-dark transition-colors duration-300 group-hover:text-hossidev-primary sm:text-lg">
                      {vantagem.titulo}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-hossidev-dark/70">
                      {vantagem.descricao}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
