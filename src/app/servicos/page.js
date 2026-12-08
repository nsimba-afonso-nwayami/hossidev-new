import Banner from "@/components/ui/Banner";
import Introducao from "@/components/servicos/Introducao";
import NossosServicos from "@/components/servicos/NossosServicos";
import ComoTrabalhamos from "@/components/servicos/ComoTrabalhamos";PorqueEscolher
import PorqueEscolher from "@/components/servicos/PorqueEscolher";
import CTA from "@/components/servicos/CTA";

// SEO Principal otimizado
export const metadata = {
  title: "Serviços | HOSSIDEV",

  description: "Site da hossidev",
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