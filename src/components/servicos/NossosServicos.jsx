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
    titulo: "Sistemas de RADAR",
    categoria: "Monitoramento",
    preco: "Sob consulta",
    descricao:
      "Soluções tecnológicas de radar para monitoramento e controlo de velocidade.",
    icone: "fas fa-satellite-dish",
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
    titulo: "Controlo de Acesso RFID",
    categoria: "Segurança",
    preco: "Sob consulta",
    descricao:
      "Soluções de controlo de acesso para gerir e proteger a entrada em instalações.",
    icone: "fas fa-id-card",
  },
  {
    titulo: "Energias Renováveis",
    categoria: "Energia",
    preco: "Sob consulta",
    descricao:
      "Soluções de energia renovável para melhorar a eficiência e a autonomia energética.",
    icone: "fas fa-solar-panel",
  },
  {
    titulo: "Softwares de Arquitetura",
    categoria: "Software",
    preco: "Sob consulta",
    descricao:
      "Instalação e configuração de ferramentas de desenho técnico e modelagem 3D.",
    icone: "fas fa-drafting-compass",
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
  {
    titulo: "Sistemas Personalizados",
    categoria: "Software",
    preco: "Sob consulta",
    descricao:
      "Desenvolvimento de soluções informáticas adaptadas aos processos e necessidades de cada negócio.",
    icone: "fas fa-code",
  },
  {
    titulo: "Fechadura Magnética Simples",
    categoria: "Segurança",
    preco: "150.000 Kz",
    descricao:
      "Solução de controlo de acesso com fechadura magnética para reforçar a segurança de instalações.",
    icone: "fas fa-lock",
  },
  {
    titulo: "Sistema Biométrico Analógico",
    categoria: "Biometria",
    preco: "100.000 Kz",
    descricao:
      "Sistema de identificação biométrica para controlo e gestão de acessos.",
    icone: "fas fa-fingerprint",
  },
  {
    titulo: "Sistema Biométrico Completo",
    categoria: "Biometria",
    preco: "400.000 Kz",
    descricao:
      "Solução completa de controlo de acesso através de identificação biométrica.",
    icone: "fas fa-fingerprint",
  },
  {
    titulo: "Controlo de Acesso e Biometria",
    categoria: "Segurança",
    preco: "400.000 Kz",
    descricao:
      "Integração de tecnologias de controlo de acesso e identificação biométrica.",
    icone: "fas fa-user-shield",
  },
  {
    titulo: "Manutenção Preventiva",
    categoria: "Manutenção",
    preco: "Sob consulta",
    descricao:
      "Serviços de manutenção preventiva para preservar o funcionamento e a fiabilidade dos equipamentos.",
    icone: "fas fa-tools",
  },
];

export default function NossosServicos() {
  return (
    <section className="bg-hossidev-light py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="text-hossidev-dark">Os nossos </span>
            <span className="text-hossidev-primary">serviços</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Conheça as nossas soluções e descubra os serviços que
            disponibilizamos para responder aos diferentes desafios
            tecnológicos de empresas e particulares.
          </p>
        </div>

        {/* Lista de serviços */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((servico) => (
            <div
              key={servico.titulo}
              className="group flex flex-col rounded-lg border border-white/80 bg-white p-6 shadow-sm transition-all duration-500 ease-in-out hover:-translate-y-1 hover:border-hossidev-primary/30 hover:shadow-lg"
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
      </div>
    </section>
  );
}
