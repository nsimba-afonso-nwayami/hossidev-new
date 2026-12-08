import Banner from "@/components/ui/Banner";
import InformacoesContato from "@/components/contatos/InformacoesContato";
import FormularioContato from "@/components/contatos/FormularioContato";
import Mapa from "@/components/contatos/Mapa";

// SEO Principal otimizado
export const metadata = {
  title: "Contatos | HOSSIDEV",

  description: "Site da hossidev",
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