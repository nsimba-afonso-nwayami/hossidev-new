import Banner from "@/components/ui/Banner";
import Historia from "@/components/sobre/Historia";
import MissaoVisaoValores from "@/components/sobre/MissaoVisaoValores";

// SEO Principal otimizado
export const metadata = {
  title: "Sobre | HOSSIDEV",

  description: "Site da hossidev",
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