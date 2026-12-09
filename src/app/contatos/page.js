import Banner from "@/components/ui/Banner";
import InformacoesContato from "@/components/contatos/InformacoesContato";
import FormularioContato from "@/components/contatos/FormularioContato";
import Mapa from "@/components/contatos/Mapa";

export const metadata = {
  title: "Contatos | Fale com a HOSSIDEV",

  description:
    "Entre em contacto com a HOSSIDEV para solicitar informações, apresentar projectos ou conhecer as nossas soluções tecnológicas. Estamos disponíveis para esclarecer dúvidas e identificar soluções adequadas às necessidades do seu negócio.",

  keywords: [
    "contactos HOSSIDEV",
    "contactar empresa de tecnologia em Angola",
    "contactos serviços tecnológicos",
    "consultoria tecnológica em Angola",
    "orçamento de serviços tecnológicos",
    "desenvolvimento de software em Angola",
    "suporte tecnológico",
  ],

  alternates: {
    canonical: "/contatos",
  },

  openGraph: {
    title: "Contatos | Fale com a HOSSIDEV",
    description:
      "Tem um projecto ou procura uma solução tecnológica? Entre em contacto com a HOSSIDEV e fale com a nossa equipa.",
    url: "/contatos",
    siteName: "HOSSIDEV",
    locale: "pt_AO",
    type: "website",
    images: [
      {
        url: "/img/preview.jpeg",
        width: 1200,
        height: 630,
        alt: "Entre em contacto com a HOSSIDEV",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contactos | Fale com a HOSSIDEV",
    description:
      "Entre em contacto com a HOSSIDEV para conhecer as nossas soluções tecnológicas e apresentar o seu projecto.",
    images: ["/img/preview.jpeg"],
  },
};

export default function Contatos() {
  return (
    <>
      <Banner
        imagem="/img/contato.jpg"
        alt="Contacte a equipa HOSSIDEV"
        titulo="Vamos encontrar a solução certa para o seu negócio"
        descricao="Tem um projecto em mente ou precisa de apoio tecnológico? Entre em contacto connosco. Estamos disponíveis para ouvir as suas necessidades e ajudar a encontrar a melhor solução."
      />
      <InformacoesContato />
      <FormularioContato />
      <Mapa />
    </>
  );
}
