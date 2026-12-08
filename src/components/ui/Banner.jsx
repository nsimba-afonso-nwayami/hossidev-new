export default function Banner({
  imagem,
  titulo,
  descricao,
  alt = "",
}) {
  return (
    <section
      className="relative flex min-h-[360px] items-center overflow-hidden bg-fixed bg-center bg-cover pt-20 sm:min-h-[400px] sm:pt-20 lg:min-h-[420px]"
      style={{ backgroundImage: `url('${imagem}')` }}
      aria-label={alt}
    >
      {/* Sobreposição */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            {titulo}
          </h1>

          {descricao && (
            <p className="mt-4 max-w-2xl text-xs leading-6 text-white/80 sm:mt-5 sm:text-sm sm:leading-7 lg:text-base">
              {descricao}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
