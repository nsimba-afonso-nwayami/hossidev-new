import Banner from "@/components/ui/Banner";
//import Historia from "@/components/sobre/Historia";

// SEO Principal otimizado
export const metadata = {
  title: "Serviços | HOSSIDEV",

  description: "Site da hossidev",
};

export default function Servicos() {
  return (
    <>
      <Banner
        imagem="/img/sobre-banner.jpg"
        alt="Equipa e tecnologia Hossidev"
        titulo="Conheça a Hossidev"
        descricao="Descubra quem somos, o que fazemos e como utilizamos a tecnologia para criar soluções que impulsionam negócios."
      />
    </>
  );
}