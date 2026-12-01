"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Início" },
    { href: "/sobre", label: "Sobre" },
    { href: "/servicos", label: "Serviços" },
    { href: "/contatos", label: "Contatos" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white border-b border-hossidev-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">

          <Link href="/" className="shrink-0">
            <img
              src="/img/logo.png"
              alt="Hossidev"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <nav
            className={`
              absolute top-20 left-0 w-full bg-white
              flex flex-col gap-6 px-6
              md:static md:w-auto md:flex-row md:items-center
              md:gap-10 md:p-0
              overflow-hidden
              transition-all duration-500 ease-in-out
              md:overflow-visible md:max-h-none md:opacity-100 md:translate-y-0
              ${
                menuOpen
                  ? "max-h-96 py-8 opacity-100 translate-y-0"
                  : "max-h-0 py-0 opacity-0 -translate-y-2 pointer-events-none md:pointer-events-auto"
              }
            `}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-hossidev-dark hover:text-hossidev-primary transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-hossidev-primary text-xl transition-transform duration-300"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            <i className={`fas ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
          </button>

        </div>
      </div>
    </header>
  );
}
