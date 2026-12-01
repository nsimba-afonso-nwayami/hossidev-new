"use client";

import ButtonLink from "@/components/ui/ButtonLink";

const servicos = [
  {
    titulo: "Consultoria Estratégica",
    categoria: "Consultoria",
    preco: "Sob consulta",
    descricao:
      "Análise técnica para otimizar processos e reduzir custos operacionais através da tecnologia.",
    icone: "fas fa-lightbulb",
  },
  {
    titulo: "Segurança Eletrónica",
    categoria: "Segurança",
    preco: "150.000 Kz",
    descricao:
      "Proteção avançada com sistemas inteligentes de deteção e resposta rápida.",
    icone: "fas fa-shield-alt",
  },
  {
    titulo: "Video Vigilância CCTV",
    categoria: "Video",
    preco: "100.000 Kz",
    descricao:
      "Monitoramento em alta definição com acesso remoto e análise de vídeo em tempo real.",
    icone: "fas fa-video",
  },
  {
    titulo: "Redes e Telecomunicações",
    categoria: "Redes",
    preco: "200.000 Kz",
    descricao:
      "Implementação de infraestruturas de rede robustas para garantir alta performance.",
    icone: "fas fa-network-wired",
  },
  {
    titulo: "Criação de Sites",
    categoria: "Desenvolvimento",
    preco: "50.000 Kz",
    descricao:
      "Desenvolvimento de plataformas web responsivas, rápidas e focadas em conversão.",
    icone: "fas fa-globe",
  },
  {
    titulo: "Sistemas de Gestão Web",
    categoria: "Software",
    preco: "300.000 Kz",
    descricao:
      "Sistemas ERP e CRM personalizados para centralizar e simplificar a gestão da sua empresa.",
    icone: "fas fa-laptop-code",
  },
];

export default function Servicos() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="text-hossidev-dark">As nossas </span>
            <span className="text-hossidev-primary">soluções</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Oferecemos soluções tecnológicas completas para ajudar empresas
            a crescer, inovar e alcançar melhores resultados.
          </p>
        </div>

        {/* Lista de serviços */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((servico) => (
            <div
              key={servico.titulo}
              className="group flex flex-col rounded-lg border border-hossidev-light p-6 transition-all duration-500 ease-in-out hover:-translate-y-1 hover:border-hossidev-primary hover:shadow-lg"
            >
              {/* Ícone e categoria */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-hossidev-light text-hossidev-primary transition-all duration-500 group-hover:bg-hossidev-primary group-hover:text-white">
                  <i className={`${servico.icone} text-lg`} />
                </div>

                <span className="rounded-full bg-hossidev-light px-3 py-1 text-xs font-medium text-hossidev-primary">
                  {servico.categoria}
                </span>
              </div>

              {/* Informações */}
              <h3 className="text-lg font-bold text-hossidev-primary">
                {servico.titulo}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-hossidev-dark/70">
                {servico.descricao}
              </p>

              {/* Preço */}
              <div className="mt-6 border-t border-hossidev-light pt-5">
                <span className="text-xs text-hossidev-dark/60">
                  {servico.preco === "Sob consulta"
                    ? "Preço"
                    : "A partir de"}
                </span>

                <p className="mt-1 text-lg font-bold text-hossidev-primary">
                  {servico.preco}
                </p>
              </div>

              {/* Ação */}
              <div className="mt-5">
                <ButtonLink
                  href="/contatos"
                  variant="outline"
                  size="md"
                  fullWidth
                >
                  Solicitar orçamento
                  <i className="fas fa-arrow-right text-xs" />
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>

        {/* Ver todos os serviços */}
        <div className="mt-12 flex justify-center">
          <ButtonLink href="/servicos" variant="primary" size="md">
            Ver todos os serviços
            <i className="fas fa-arrow-right text-xs" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
