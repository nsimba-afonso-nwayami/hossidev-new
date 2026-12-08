"use client";

const contactos = [
  {
    titulo: "Telefone",
    descricao: "Entre em contacto directamente com a nossa equipa.",
    valor: "+244 924 034 804",
    icone: "fas fa-phone",
    link: "tel:+244924034804",
  },
  {
    titulo: "E-mail",
    descricao: "Envie as suas dúvidas, pedidos ou solicitações.",
    valor: "geral@hossidev.com",
    icone: "fas fa-envelope",
    link: "mailto:geral@hossidev.com",
  },
  {
    titulo: "Localização",
    descricao: "Visite-nos e conheça melhor os nossos serviços.",
    valor: "Benfica — Zona Verde 3, Luanda, Angola",
    icone: "fas fa-map-marker-alt",
    link: "https://www.google.com/maps/search/?api=1&query=Luanda+Angola",
  },
];

export default function InformacoesContato() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">Entre em </span>
            <span className="text-hossidev-primary">contacto</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Estamos disponíveis para esclarecer as suas dúvidas e conversar
            sobre soluções tecnológicas para o seu negócio.
          </p>
        </div>

        {/* Cards de contacto */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {contactos.map((contacto) => (
            <div
              key={contacto.titulo}
              className="group flex flex-col items-center rounded-lg border border-hossidev-primary/20 p-6 text-center transition-all duration-500 ease-in-out hover:-translate-y-1 hover:border-hossidev-primary hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-hossidev-light text-hossidev-primary transition-all duration-500 ease-in-out group-hover:bg-hossidev-primary group-hover:text-white">
                <i
                  className={`${contacto.icone} text-xl transition-transform duration-500 ease-in-out group-hover:scale-110`}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-lg font-bold text-hossidev-primary transition-colors duration-500">
                {contacto.titulo}
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-hossidev-dark/70">
                {contacto.descricao}
              </p>

              <a
                href={contacto.link}
                target={
                  contacto.titulo === "Localização" ? "_blank" : undefined
                }
                rel={
                  contacto.titulo === "Localização"
                    ? "noopener noreferrer"
                    : undefined
                }
                className="mt-4 break-all text-sm font-semibold text-hossidev-primary transition-colors hover:text-hossidev-secondary"
              >
                {contacto.valor}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
