"use client";

import { useState } from "react";

const perguntas = [
  {
    pergunta: "Que serviços a Hossidev disponibiliza?",
    resposta:
      "Trabalhamos com desenvolvimento de websites e sistemas, consultoria tecnológica, segurança eletrónica, videovigilância, redes e telecomunicações, entre outras soluções.",
  },
  {
    pergunta: "Como posso solicitar um orçamento?",
    resposta:
      "Entre em contacto connosco e partilhe os detalhes do que pretende. A nossa equipa irá analisar as suas necessidades e preparar uma proposta adequada.",
  },
  {
    pergunta: "Os serviços são personalizados?",
    resposta:
      "Sim. Cada solução é desenvolvida tendo em conta os objetivos, os requisitos e a realidade de cada cliente.",
  },
  {
    pergunta: "Quanto tempo demora um projeto?",
    resposta:
      "O prazo varia conforme a dimensão e a complexidade do projeto. Após a avaliação dos requisitos, apresentamos uma estimativa de execução.",
  },
  {
    pergunta: "Existe suporte após a conclusão do projeto?",
    resposta:
      "Sim. Disponibilizamos acompanhamento e assistência técnica, de acordo com as condições definidas para cada serviço.",
  },
  {
    pergunta: "Como posso começar a trabalhar com a Hossidev?",
    resposta:
      "Pode começar através dos nossos canais de contacto. Vamos conversar sobre a sua ideia, compreender os seus objetivos e definir os próximos passos.",
  },
];

export default function PerguntasFrequentes() {
  const [aberta, setAberta] = useState(null);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">Perguntas </span>
            <span className="text-hossidev-primary">frequentes</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/70 sm:text-base">
            Encontre respostas às dúvidas mais comuns sobre os nossos
            serviços, processos e formas de trabalhar.
          </p>
        </div>

        {/* Perguntas */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {perguntas.map((item, index) => {
            const isOpen = aberta === index;

            return (
              <div
                key={item.pergunta}
                className={`self-start rounded-lg border p-5 transition-colors duration-300 sm:p-6 ${
                  isOpen
                    ? "border-hossidev-primary bg-hossidev-light"
                    : "border-hossidev-light bg-white hover:border-hossidev-primary/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setAberta(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold leading-6 text-hossidev-dark sm:text-base">
                    {item.pergunta}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                      isOpen
                        ? "bg-hossidev-primary text-white"
                        : "bg-hossidev-light text-hossidev-primary"
                    }`}
                  >
                    <i
                      className={`fas ${
                        isOpen ? "fa-minus" : "fa-plus"
                      } text-xs`}
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-4 text-sm leading-7 text-hossidev-dark/70">
                      {item.resposta}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contacto */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-lg bg-hossidev-primary px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              Ainda tem alguma questão?
            </h3>
            <p className="mt-2 text-sm leading-6 text-hossidev-light/80">
              Estamos disponíveis para esclarecer as suas dúvidas.
            </p>
          </div>

          <a
            href="/contatos"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-white px-6 py-3 text-sm font-semibold text-hossidev-primary transition-colors duration-300 hover:bg-hossidev-light"
          >
            Entre em contacto
            <i className="fas fa-arrow-right text-xs" />
          </a>
        </div>
      </div>
    </section>
  );
}
