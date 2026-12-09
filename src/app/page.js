import Hero from "@/components/home/Hero";
import Indicadores from "@/components/home/Indicadores";
import Sobre from "@/components/home/Sobre";
import Servicos from "@/components/home/Servicos";
import PorqueEscolher from "@/components/home/PorqueEscolher";
import PerguntasFrequentes from "@/components/home/PerguntasFrequentes";
import ChamadaAcao from "@/components/home/ChamadaAcao";

export const metadata = {
  title: "HOSSIDEV | Tecnologia, Inovação e Soluções Digitais",

  description:
    "A HOSSIDEV é uma empresa de tecnologia dedicada à concepção, desenvolvimento e implementação de soluções tecnológicas. Actuamos nas áreas de software, infraestruturas de redes, segurança electrónica e consultoria, combinando conhecimento técnico e inovação para apoiar a transformação digital e a eficiência dos negócios.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "HOSSIDEV | Tecnologia, Inovação e Soluções Digitais",
    description:
      "Conheça a HOSSIDEV e descubra soluções tecnológicas em desenvolvimento de software, redes, segurança electrónica e consultoria para empresas e particulares.",
    url: "/",
    siteName: "HOSSIDEV",
    locale: "pt_AO",
    type: "website",
    images: [
      {
        url: "/img/preview.jpeg",
        width: 1200,
        height: 630,
        alt: "HOSSIDEV — Tecnologia, Inovação e Soluções Digitais",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "HOSSIDEV | Tecnologia, Inovação e Soluções Digitais",
    description:
      "Soluções tecnológicas, desenvolvimento de software, redes e segurança electrónica para impulsionar negócios.",
    images: [
      {
        url: "/img/preview.jpeg",
        alt: "HOSSIDEV — Tecnologia, Inovação e Soluções Digitais",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Indicadores />
      <Sobre />
      <Servicos />
      <PorqueEscolher />
      <PerguntasFrequentes />
      <ChamadaAcao />
    </>
  );
}
