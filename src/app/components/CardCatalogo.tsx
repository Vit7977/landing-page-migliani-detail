interface CardCatalogoProps {
  nome: string;
  descricao: string;
  preco: number;
}

const WHATSAPP = "5515991057205";

export default function CardCatalogo({ nome, descricao, preco }: CardCatalogoProps) {
  const precoFormatado = preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const mensagem = encodeURIComponent(
    `Olá, tudo bem? Vi o serviço "${nome}" (${precoFormatado}) no site da Migliani Detail e gostaria de pedir um orçamento e agendar um horário.`
  );

  return (
    <article
      className="group flex h-full w-full max-w-sm cursor-default flex-col overflow-hidden rounded-lg
        border border-zinc-800 bg-zinc-950
        transition-all duration-300
        hover:-translate-y-1 hover:scale-[1.03] hover:animate-glow-card
        motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:hover:animate-none"
    >
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex-1">
          <h3 className="break-words font-serif text-lg font-bold uppercase tracking-wide text-white sm:text-2xl">
            {nome}
          </h3>
          <p className="mt-3 font-serif text-sm leading-relaxed text-zinc-400 sm:text-base">
            {descricao}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
          <span className="font-serif text-lg font-bold text-white sm:text-xl">
            {precoFormatado}
          </span>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${mensagem}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md bg-[#ce2b37] px-5 text-center font-serif font-medium text-white
              transition-all duration-300 hover:bg-red-500 active:scale-95
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            PEDIR
          </a>
        </div>
      </div>
    </article>
  );
}