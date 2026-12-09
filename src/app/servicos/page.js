import Banner from "@/components/ui/Banner";
import Introducao from "@/components/servicos/Introducao";
import NossosServicos from "@/components/servicos/NossosServicos";
import ComoTrabalhamos from "@/components/servicos/ComoTrabalhamos";
import PorqueEscolher from "@/components/servicos/PorqueEscolher";
import CTA from "@/components/servicos/CTA";

export const metadata = {
  title: "Serviços Tecnológicos | HOSSIDEV",

  description:
    "Explore os serviços da HOSSIDEV: desenvolvimento de software e sites, sistemas de gestão, redes e telecomunicações, segurança electrónica, videovigilância, controlo de acesso e consultoria tecnológica. Soluções adaptadas às necessidades de cada negócio.",

  keywords: [
    "serviços tecnológicos em Angola",
    "serviços HOSSIDEV",
    "desenvolvimento de software",
    "criação de sites",
    "sistemas de gestão web",
    "segurança electrónica",
    "videovigilância CCTV",
    "sistemas de RADAR",
    "redes e telecomunicações",
    "controlo de acesso",
    "consultoria tecnológica",
    "manutenção preventiva",
  ],

  alternates: {
    canonical: "/servicos",
  },

  openGraph: {
    title: "Serviços Tecnológicos | HOSSIDEV",
    description:
      "Conheça as soluções tecnológicas da HOSSIDEV nas áreas de software, segurança electrónica, redes, telecomunicações e consultoria.",
    url: "/servicos",
    siteName: "HOSSIDEV",
    locale: "pt_AO",
    type: "website",
    images: [
      {
        url: "/img/preview.jpeg",
        width: 1200,
        height: 630,
        alt: "Serviços tecnológicos da HOSSIDEV",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Serviços Tecnológicos | HOSSIDEV",
    description:
      "Soluções de software, redes, segurança electrónica e consultoria tecnológica para empresas e particulares.",
    images: ["/img/preview.jpeg"],
  },
};

export default function Servicos() {
  return (
    <>
      <Banner
        imagem="/img/servicos.jpg"
        alt="Soluções tecnológicas e serviços da HOSSIDEV"
        titulo="Soluções tecnológicas para impulsionar o seu negócio"
        descricao="Conheça os nossos serviços e descubra como combinamos tecnologia, inovação e experiência para desenvolver soluções que respondem às necessidades do seu negócio."
      />
      <Introducao />
      <NossosServicos />
      <ComoTrabalhamos />
      <PorqueEscolher />
      <CTA />
    </>
  );
}
