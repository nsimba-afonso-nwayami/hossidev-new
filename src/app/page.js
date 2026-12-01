import Hero from "@/components/home/Hero";
import Indicadores from "@/components/home/Indicadores";
import Sobre from "@/components/home/Sobre";
import Servicos from "@/components/home/Servicos";
import PorqueEscolher from "@/components/home/PorqueEscolher";
import PerguntasFrequentes from "@/components/home/PerguntasFrequentes";
import ChamadaAcao from "@/components/home/ChamadaAcao";

// SEO Principal otimizado
export const metadata = {
  title: "HOSSIDEV",

  description: "Site da hossidev",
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