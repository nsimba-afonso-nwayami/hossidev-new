import Link from "next/link";

import ButtonLink from "@/components/ui/ButtonLink";

export const metadata = {
  title: "Página não encontrada | HOSSIDEV",
  description:
    "A página que procura não existe ou foi movida. Verifique o endereço ou regresse à página inicial da HOSSIDEV.",
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Página não encontrada | HOSSIDEV",
    description:
      "A página que procura não existe ou foi movida. Continue a navegar pelo website da HOSSIDEV.",
    type: "website",
    siteName: "HOSSIDEV",
    locale: "pt_AO",
  },
  twitter: {
    card: "summary",
    title: "Página não encontrada | HOSSIDEV",
    description:
      "A página que procura não existe ou foi movida.",
  },
};

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-white px-6 py-8">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
        <img
          src="/img/404.png"
          alt="Página não encontrada"
          className="mb-4 w-full max-w-[260px] object-contain"
        />

        <h1 className="text-2xl font-bold tracking-tight text-hossidev-primary sm:text-3xl">
          Página não encontrada
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-hossidev-dark/70">
          A página que procura não existe ou foi movida.
          Verifique o endereço ou escolha uma das opções abaixo.
        </p>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-hossidev-primary px-5 py-3 text-sm font-semibold text-hossidev-primary transition-colors hover:bg-hossidev-light"
          >
            <i className="fas fa-arrow-left text-xs" />
            Voltar de onde saiu
          </Link>

          <ButtonLink href="/" variant="primary" size="md">
            <i className="fas fa-home mr-2 text-xs" />
            Página inicial
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
