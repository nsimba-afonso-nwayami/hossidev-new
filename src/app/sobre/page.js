import Banner from "@/components/ui/Banner";
import Historia from "@/components/sobre/Historia";
import MissaoVisaoValores from "@/components/sobre/MissaoVisaoValores";

export const metadata = {
  title: "Sobre Nós | Conheça a HOSSIDEV",

  description:
    "Conheça a HOSSIDEV, uma empresa de tecnologia dedicada à concepção e implementação de soluções tecnológicas. Descubra a nossa identidade, missão, visão e valores, e como contribuímos para a inovação e transformação digital.",

  keywords: [
    "sobre a HOSSIDEV",
    "empresa de tecnologia em Angola",
    "soluções tecnológicas",
    "inovação tecnológica",
    "transformação digital",
    "missão e valores HOSSIDEV",
  ],

  alternates: {
    canonical: "/sobre",
  },

  openGraph: {
    title: "Sobre Nós | Conheça a HOSSIDEV",
    description:
      "Descubra a identidade, missão, visão e valores da HOSSIDEV e conheça a nossa abordagem à tecnologia e à inovação.",
    url: "/sobre",
    siteName: "HOSSIDEV",
    locale: "pt_AO",
    type: "website",
    images: [
      {
        url: "/img/preview.jpeg",
        width: 1200,
        height: 630,
        alt: "Conheça a HOSSIDEV — Tecnologia e Inovação",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Sobre Nós | Conheça a HOSSIDEV",
    description:
      "Conheça a identidade, missão, visão e valores da HOSSIDEV.",
    images: ["/img/preview.jpeg"],
  },
};

export default function Sobre() {
  return (
    <>
      <Banner
        imagem="/img/sobre-banner.jpg"
        alt="Equipa e tecnologia Hossidev"
        titulo="Conheça a Hossidev"
        descricao="Descubra quem somos, o que fazemos e como utilizamos a tecnologia para criar soluções que impulsionam negócios."
      />
      <Historia />
      <MissaoVisaoValores />
    </>
  );
}
