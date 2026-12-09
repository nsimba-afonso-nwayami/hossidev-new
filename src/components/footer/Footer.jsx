"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState("2026");

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="bg-hossidev-primary text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 py-16 lg:py-20">

          {/* Marca */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <img
                src="/img/logo.png"
                alt="Hossidev"
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-hossidev-light leading-7 max-w-xs">
              Transformamos ideias em soluções tecnológicas que conectam
              pessoas, impulsionam negócios e criam novas oportunidades.
            </p>

            <div className="flex items-center gap-5 mt-7">
              <a
                href="https://www.facebook.com/Hossidev/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-hossidev-light hover:text-white transition-colors duration-300"
              >
                <i className="fab fa-facebook-f text-lg" />
              </a>

              <a
                href="https://www.instagram.com/hossidev/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-hossidev-light hover:text-white transition-colors duration-300"
              >
                <i className="fab fa-instagram text-lg" />
              </a>

              <a
                href="https://www.linkedin.com/hossidev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-hossidev-light hover:text-white transition-colors duration-300"
              >
                <i className="fab fa-linkedin-in text-lg" />
              </a>

              <a
                href="https://wa.me/244924034804"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-hossidev-light hover:text-white transition-colors duration-300"
              >
                <i className="fab fa-whatsapp text-lg" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-base font-semibold mb-7">
              Explore
            </h3>

            <div className="flex flex-col items-start gap-5">
              <Link href="/" className="text-sm text-hossidev-light hover:text-white transition-colors duration-300">
                Início
              </Link>

              <Link href="/sobre" className="text-sm text-hossidev-light hover:text-white transition-colors duration-300">
                Sobre nós
              </Link>

              <Link href="/servicos" className="text-sm text-hossidev-light hover:text-white transition-colors duration-300">
                Nossas soluções
              </Link>

              <Link href="/contatos" className="text-sm text-hossidev-light hover:text-white transition-colors duration-300">
                Contactos
              </Link>
            </div>
          </div>

          {/* Soluções */}
          <div>
            <h3 className="text-base font-semibold mb-7">
              O que fazemos
            </h3>

            <div className="flex flex-col items-start gap-5">
              <Link href="/servicos" className="text-sm text-hossidev-light hover:text-white transition-colors duration-300">
                Desenvolvimento Web
              </Link>

              <Link href="/servicos" className="text-sm text-hossidev-light hover:text-white transition-colors duration-300">
                Aplicações e Sistemas
              </Link>

              <Link href="/servicos" className="text-sm text-hossidev-light hover:text-white transition-colors duration-300">
                Consultoria Tecnológica
              </Link>

              <Link href="/servicos" className="text-sm text-hossidev-light hover:text-white transition-colors duration-300">
                Soluções Digitais
              </Link>
            </div>
          </div>

          {/* Contactos */}
          <div>
            <h3 className="text-base font-semibold mb-7">
              Vamos conversar?
            </h3>

            <p className="text-sm text-hossidev-light leading-7 mb-6">
              Tem um projeto em mente? Estamos disponíveis para ajudar
              a transformar a sua ideia em realidade.
            </p>

            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <i className="fas fa-envelope text-hossidev-light" />
                <span className="text-sm text-hossidev-light">
                  geral@hossidev.com
                </span>
              </div>

              <Link
                href="/contatos"
                className="inline-flex items-center gap-3 text-sm font-semibold text-white hover:gap-5 transition-all duration-300"
              >
                Fale connosco
                <i className="fas fa-arrow-right text-xs" />
              </Link>
            </div>
          </div>

        </div>

        {/* Barra inferior */}
        <div className="border-t border-hossidev-secondary py-7 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-sm text-hossidev-light text-center">
            &copy; {currentYear} Hossidev. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-7">
            <Link
              href="/privacidade"
              className="text-sm text-hossidev-light hover:text-white transition-colors duration-300"
            >
              Privacidade
            </Link>

            <Link
              href="/termos"
              className="text-sm text-hossidev-light hover:text-white transition-colors duration-300"
            >
              Termos de uso
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
