import Image from "next/image";

export default function Historia() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Imagem */}
        <div className="relative min-h-[350px] overflow-hidden rounded-lg sm:min-h-[480px]">
          <Image
            src="/img/historia.jpg"
            alt="Percurso e evolução da Hossidev"
            fill
            priority
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Conteúdo */}
        <div>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            <span className="text-hossidev-dark">A nossa </span>
            <span className="text-hossidev-primary">história</span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-hossidev-dark/75 sm:text-base">
            A Hossidev nasceu da vontade de transformar desafios em
            oportunidades através da tecnologia. Desde o início, procuramos
            desenvolver soluções capazes de responder às necessidades reais
            das empresas e contribuir para a sua evolução.
          </p>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/75 sm:text-base">
            Ao longo do nosso percurso, ampliámos as nossas áreas de atuação,
            reunindo diferentes competências em tecnologia, desenvolvimento
            de sistemas, segurança eletrónica e infraestruturas de comunicação.
          </p>

          <p className="mt-4 text-sm leading-7 text-hossidev-dark/75 sm:text-base">
            Hoje, continuamos orientados pela inovação, qualidade e
            compromisso, procurando construir soluções que gerem valor
            e relações duradouras com os nossos clientes.
          </p>

          {/* Destaque */}
          <div className="mt-8 border-l-4 border-hossidev-primary pl-5">
            <p className="text-base font-semibold leading-7 text-hossidev-primary">
              Acreditamos que a tecnologia deve criar oportunidades e
              aproximar negócios do futuro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
