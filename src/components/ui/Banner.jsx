export default function Banner({
  imagem,
  titulo,
  descricao,
  alt = "",
}) {
  return (
    <section className="relative flex min-h-[300px] items-center overflow-hidden bg-fixed bg-center bg-cover sm:min-h-[360px]"
      style={{ backgroundImage: `url('${imagem}')` }}
      aria-label={alt}
    >
      {/* Sobreposição */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {titulo}
          </h1>

          {descricao && (
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              {descricao}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
