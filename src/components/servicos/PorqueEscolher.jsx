"use client";

const diferenciais = [
  {
    titulo: "Conhecimento multidisciplinar",
    descricao:
      "Integramos diferentes áreas tecnológicas para desenvolver e implementar soluções que respondem a desafios reais.",
  },
  {
    titulo: "Soluções à medida",
    descricao:
      "Cada projecto parte das necessidades do cliente, respeitando os seus objectivos e requisitos específicos.",
  },
  {
    titulo: "Rigor na execução",
    descricao:
      "Damos atenção à qualidade técnica, à precisão e aos detalhes em todas as fases de implementação.",
  },
  {
    titulo: "Suporte e continuidade",
    descricao:
      "Acompanhamos as soluções implementadas, contribuindo para a sua fiabilidade e continuidade operacional.",
  },
];

export default function PorqueEscolher() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">Porquê escolher a </span>
            <span className="text-hossidev-primary">HOSSIDEV?</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Escolher a HOSSIDEV é contar com uma abordagem orientada para
            soluções tecnológicas bem pensadas, executadas com rigor e
            alinhadas com as necessidades de cada cliente.
          </p>
        </div>

        {/* Diferenciais */}
        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:mt-16 lg:gap-x-20">
          {diferenciais.map((item) => (
            <article
              key={item.titulo}
              className="border-t border-hossidev-primary/20 pt-6 sm:pt-7"
            >
              <h3 className="text-xl font-semibold text-hossidev-primary sm:text-2xl">
                {item.titulo}
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-hossidev-dark/70 sm:text-base sm:leading-8">
                {item.descricao}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
