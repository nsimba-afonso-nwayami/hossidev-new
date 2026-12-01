"use client";

const indicadores = [
  {
    titulo: "Inovação",
    descricao:
      "Desenvolvemos soluções modernas para acompanhar a evolução tecnológica.",
    icone: "fas fa-lightbulb",
  },
  {
    titulo: "Qualidade",
    descricao:
      "Priorizamos a excelência e a atenção aos detalhes em cada projeto.",
    icone: "fas fa-medal",
  },
  {
    titulo: "Compromisso",
    descricao:
      "Trabalhamos com dedicação para responder às necessidades dos nossos clientes.",
    icone: "fas fa-handshake",
  },
  {
    titulo: "Tecnologia",
    descricao:
      "Utilizamos tecnologias atuais para criar soluções eficientes e funcionais.",
    icone: "fas fa-laptop-code",
  },
];

export default function Indicadores() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {indicadores.map((indicador) => (
            <div
              key={indicador.titulo}
              className="group flex flex-col items-center rounded-lg border border-transparent p-6 text-center transition-all duration-500 ease-in-out hover:-translate-y-1 hover:border-hossidev-primary hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-hossidev-light text-hossidev-primary transition-all duration-500 ease-in-out group-hover:bg-hossidev-primary group-hover:text-white">
                <i className={`${indicador.icone} text-xl transition-transform duration-500 ease-in-out group-hover:scale-110`} />
              </div>

              <h3 className="text-lg font-bold text-hossidev-primary transition-colors duration-500">
                {indicador.titulo}
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-hossidev-dark/70">
                {indicador.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
