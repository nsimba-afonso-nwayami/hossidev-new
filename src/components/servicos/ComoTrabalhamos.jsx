"use client";

const etapas = [
  {
    titulo: "Análise",
    descricao:
      "Identificamos as necessidades do cliente e avaliamos os requisitos técnicos do projecto.",
    lado: "esquerda",
  },
  {
    titulo: "Planeamento",
    descricao:
      "Definimos a solução, as tecnologias e os recursos necessários para a sua execução.",
    lado: "direita",
  },
  {
    titulo: "Implementação",
    descricao:
      "Desenvolvemos, instalamos e configuramos a solução de acordo com o que foi definido.",
    lado: "esquerda",
  },
  {
    titulo: "Acompanhamento",
    descricao:
      "Realizamos testes, verificamos os resultados e prestamos o suporte técnico necessário.",
    lado: "direita",
  },
];

export default function ComoTrabalhamos() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">Como </span>
            <span className="text-hossidev-primary">trabalhamos</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Cada serviço é desenvolvido com atenção às necessidades do
            cliente, rigor técnico e compromisso com a qualidade.
          </p>
        </div>

        {/* Linha do tempo */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          {/* Linha central: visível apenas em ecrãs maiores */}
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-hossidev-primary/20 sm:block" />

          <div className="space-y-8 sm:space-y-16">
            {etapas.map((etapa) => (
              <article
                key={etapa.titulo}
                className="relative grid grid-cols-1 items-center gap-3 sm:grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)] sm:gap-4"
              >
                {/* Conteúdo esquerdo */}
                <div className="sm:col-start-1 sm:row-start-1">
                  {etapa.lado === "esquerda" && (
                    <div className="text-left sm:text-right">
                      <h3 className="text-base font-bold text-hossidev-primary sm:text-xl">
                        {etapa.titulo}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-hossidev-dark/70 sm:mt-3 sm:text-sm sm:leading-7">
                        {etapa.descricao}
                      </p>
                    </div>
                  )}
                </div>

                {/* Marcador central */}
                <div className="hidden justify-center sm:col-start-2 sm:row-start-1 sm:flex">
                  <div className="z-10 h-3 w-3 rounded-full border-2 border-hossidev-primary bg-white ring-4 ring-white" />
                </div>

                {/* Conteúdo direito */}
                <div className="sm:col-start-3 sm:row-start-1">
                  {etapa.lado === "direita" && (
                    <div className="text-left">
                      <h3 className="text-base font-bold text-hossidev-primary sm:text-xl">
                        {etapa.titulo}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-hossidev-dark/70 sm:mt-3 sm:text-sm sm:leading-7">
                        {etapa.descricao}
                      </p>
                    </div>
                  )}
                </div>

                {/* Marcador discreto no mobile */}
                <div className="absolute right-0 top-1 hidden h-2 w-2 rounded-full bg-hossidev-primary sm:hidden" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
