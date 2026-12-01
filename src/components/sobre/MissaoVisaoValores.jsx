"use client";

const valores = [
  {
    titulo: "Compromisso",
    descricao:
      "Assumimos cada projeto com responsabilidade e dedicação, procurando corresponder às expectativas dos nossos clientes.",
    icone: "fas fa-handshake",
  },
  {
    titulo: "Inovação",
    descricao:
      "Procuramos novas ideias e tecnologias para desenvolver soluções relevantes e acompanhar a evolução do mercado.",
    icone: "fas fa-lightbulb",
  },
  {
    titulo: "Qualidade",
    descricao:
      "Valorizamos o rigor, a atenção aos detalhes e a excelência em cada solução que entregamos.",
    icone: "fas fa-award",
  },
  {
    titulo: "Integridade",
    descricao:
      "Agimos com transparência, ética e respeito na relação com clientes, parceiros e colaboradores.",
    icone: "fas fa-shield-alt",
  },
  {
    titulo: "Excelência",
    descricao:
      "Procuramos melhorar continuamente os nossos processos, serviços e resultados.",
    icone: "fas fa-chart-line",
  },
  {
    titulo: "Colaboração",
    descricao:
      "Acreditamos no trabalho em equipa e na construção de relações que promovem o crescimento mútuo.",
    icone: "fas fa-users",
  },
];

export default function MissaoVisaoValores() {
  return (
    <section className="bg-hossidev-light py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">O que nos </span>
            <span className="text-hossidev-primary">orienta</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Os princípios que definem a nossa identidade, orientam as nossas
            decisões e sustentam a forma como trabalhamos.
          </p>
        </div>

        {/* Missão e Visão */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-lg bg-hossidev-primary p-8 sm:p-10">
            <i className="fas fa-bullseye text-2xl text-white/80" />

            <h3 className="mt-6 text-2xl font-bold text-white">
              A nossa missão
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
              Desenvolver e fornecer soluções tecnológicas inovadoras,
              eficientes e acessíveis, ajudando empresas a superar desafios,
              otimizar processos e alcançar os seus objetivos.
            </p>
          </div>

          <div className="rounded-lg bg-white p-8 sm:p-10">
            <i className="fas fa-eye text-2xl text-hossidev-primary" />

            <h3 className="mt-6 text-2xl font-bold text-hossidev-dark">
              A nossa visão
            </h3>

            <p className="mt-4 text-sm leading-7 text-hossidev-dark/75 sm:text-base">
              Ser uma referência no setor tecnológico, reconhecida pela
              qualidade das soluções, capacidade de inovação e contribuição
              para a transformação digital das organizações.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h3 className="text-2xl font-bold text-hossidev-dark sm:text-3xl">
              Os valores que nos definem
            </h3>

            <p className="max-w-md text-sm leading-6 text-hossidev-dark/70">
              Princípios que estão presentes em cada projeto e em todas as
              nossas relações profissionais.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {valores.map((valor) => (
              <div
                key={valor.titulo}
                className="group border-t border-hossidev-dark/15 py-7"
              >
                <div className="flex items-center gap-4">
                  <i
                    className={`${valor.icone} text-xl text-hossidev-primary transition-transform duration-300 group-hover:scale-110`}
                  />

                  <h4 className="text-lg font-bold text-hossidev-dark transition-colors duration-300 group-hover:text-hossidev-primary">
                    {valor.titulo}
                  </h4>
                </div>

                <p className="mt-4 text-sm leading-7 text-hossidev-dark/70">
                  {valor.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
