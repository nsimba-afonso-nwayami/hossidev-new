"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import ButtonLink from "@/components/ui/ButtonLink";

import "swiper/css";
import "swiper/css/effect-fade";

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const slides = [
    {
      image: "/img/hero1.jpg",
      title: "Tecnologia que impulsiona o seu negócio.",
      description:
        "Desenvolvemos soluções tecnológicas inovadoras que ajudam empresas a crescer, otimizar processos e alcançar novos resultados.",
      primary: "Conheça os nossos serviços",
      secondary: "Fale connosco",
    },
    {
      image: "/img/hero2.jpg",
      title: "Transformamos ideias em soluções digitais.",
      description:
        "Criamos websites, aplicações e sistemas personalizados para responder aos desafios e às necessidades de cada negócio.",
      primary: "Explore as nossas soluções",
      secondary: "Sobre a Hossidev",
    },
    {
      image: "/img/hero3.jpg",
      title: "O futuro do seu negócio começa com inovação.",
      description:
        "Unimos tecnologia, criatividade e conhecimento para desenvolver soluções que fazem a diferença no mundo digital.",
      primary: "Comece o seu projeto",
      secondary: "Entre em contacto",
    },
  ];

  return (
    <section className="pt-20">
      {isMounted ? (
        <Swiper
          modules={[Autoplay, EffectFade]}
          grabCursor={true}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          loop
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          className="h-[calc(100vh-5rem)] min-h-[550px] max-h-[900px]"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.image}>
              <div className="relative flex h-full items-center overflow-hidden">
                <Image
                  src={slide.image}
                  alt={`Hossidev - Slide ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover"
                />

                {/* Sobreposição preta */}
                <div className="absolute inset-0 bg-black/70" />

                {/* Conteúdo */}
                <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
                  <div className="max-w-3xl">
                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                      {slide.title}
                    </h1>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-hossidev-light sm:text-base lg:text-lg">
                      {slide.description}
                    </p>

                    {/* Botões */}
                    <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                      <ButtonLink
                        href={index === 2 ? "/contatos" : "/servicos"}
                        variant="light"
                        size="md"
                      >
                        {slide.primary}
                        <i className="fas fa-arrow-right text-xs" />
                      </ButtonLink>

                      <ButtonLink
                        href={index === 1 ? "/sobre" : "/contatos"}
                        variant="light-outline"
                        size="md"
                      >
                        {slide.secondary}
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Indicadores */}
          <div className="absolute bottom-10 left-0 z-20 w-full">
            <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 lg:px-8">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => swiperInstance?.slideToLoop(index)}
                  aria-label={`Ir para slide ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    activeSlide === index
                      ? "w-10 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </Swiper>
      ) : (
        <div className="h-[calc(100vh-5rem)] min-h-[550px] max-h-[900px] bg-hossidev-primary" />
      )}
    </section>
  );
}
