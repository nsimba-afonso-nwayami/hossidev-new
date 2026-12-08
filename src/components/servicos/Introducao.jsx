"use client";

export default function Introducao() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
          <span className="text-hossidev-dark">Tecnologia ao serviço </span>
          <span className="text-hossidev-primary">do seu negócio</span>
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-hossidev-dark/75 sm:text-base">
          Na HOSSIDEV, desenvolvemos e implementamos soluções tecnológicas
          que ajudam empresas e particulares a optimizar processos, reforçar
          a segurança e melhorar a sua eficiência. Reunimos diferentes áreas
          de especialização para oferecer serviços adaptados às necessidades
          de cada cliente.
        </p>
      </div>
    </section>
  );
}