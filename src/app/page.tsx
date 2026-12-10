import NavBar from "./components/NavBar";
import Image from "next/image";
import logo from "@/src/assets/migliani-detail-logo-completo.png";
import CardCatalogo from "./components/CardCatalogo";
import {
  FaCarSide,
  FaWhatsapp,
  FaClipboardCheck,
  FaKey,
  FaInstagram,
  FaEnvelope,
  FaLocationDot,
  FaClock,
} from "react-icons/fa6";

export default function Home() {
  const servicos = [
    {
      nome: "Lavagem detalhada",
      descricao:
        "Lavagem técnica com shampoo neutro, secagem cuidadosa e acabamento em plásticos e pneus.",
      preco: 120,
    },
    {
      nome: "Descontaminação",
      descricao:
        "Remoção de piche, ferro e resíduos que a lavagem comum não tira, deixando a pintura lisa.",
      preco: 250,
    },
    {
      nome: "Polimento técnico",
      descricao:
        "Corrige riscos leves e marcas de lavagem, devolvendo o brilho profundo da pintura.",
      preco: 650,
    },
    {
      nome: "Vitrificação",
      descricao:
        "Camada cerâmica que protege e deixa a pintura mais brilhante por muito mais tempo.",
      preco: 1800,
    },
    {
      nome: "Higienização interna",
      descricao:
        "Limpeza profunda de bancos, carpetes, teto e painel, com eliminação de odores.",
      preco: 380,
    },
    {
      nome: "Hidratação de couro",
      descricao:
        "Limpeza e hidratação dos bancos de couro para evitar ressecamento e rachaduras.",
      preco: 220,
    },
  ];

  // ----------------------------------------------------------------------

  const passos = [
    {
      titulo: "Escolha o serviço",
      texto:
        "Veja o catálogo e toque em Pedir no serviço que o seu carro precisa.",
      icone: FaCarSide,
      cor: "text-[#009246]",
      borda: "border-t-[#009246]",
    },
    {
      titulo: "Agende pelo WhatsApp",
      texto: "Você chama a gente e combinamos o dia e o horário.",
      icone: FaWhatsapp,
      cor: "text-[#f4f5f0]",
      borda: "border-t-[#f4f5f0]",
    },
    {
      titulo: "Avaliação do carro",
      texto:
        "Conferimos a pintura e o interior antes de começar, para alinhar o que será feito.",
      icone: FaClipboardCheck,
      cor: "text-[#ce2b37]",
      borda: "border-t-[#ce2b37]",
    },
    {
      titulo: "Entrega",
      texto: "Você recebe o carro impecável, com fotos do antes e depois.",
      icone: FaKey,
      cor: "text-[#009246]",
      borda: "border-t-[#009246]",
    },
  ];

  // ----------------------------------------------------------------------

  const WHATSAPP = "5515991057205";

  const contatos = [
    {
      titulo: "Instagram",
      texto: "@migliani_detail",
      href: "https://instagram.com/migliani_detail",
      icone: FaInstagram,
      cor: "text-[#ce2b37]",
    },
    {
      titulo: "E-mail",
      texto: "contato@miglianidetail.com.br",
      href: "mailto:contato@miglianidetail.com.br",
      icone: FaEnvelope,
      cor: "text-[#f4f5f0]",
    },
  ];

 return (
  <div className="w-full overflow-x-clip">
    <NavBar />

    {/* HOME */}
    <section
      id="home"
      className="flex min-h-dvh items-center justify-center bg-zinc-950 px-6 pb-8 pt-20"
    >
      <div className="flex w-full max-w-lg flex-col items-center text-center md:max-w-xl">
        <Image
          className="h-auto w-full"
          src={logo}
          alt="Logo Migliani Detail"
          priority
        />

        <h1 className="mt-4 text-balance text-xl font-bold text-white sm:text-2xl md:text-3xl">
          O CUIDADO QUE O SEU CARRO MERECE É AQUI
        </h1>

        <a
          href="#catalogo"
          className="mt-8 w-40 rounded bg-[#ce2b37] p-3 font-medium text-white
            transition-all duration-300 hover:scale-110 hover:bg-red-500
            active:scale-90 active:bg-red-950"
        >
          CATALOGO
        </a>
      </div>
    </section>

    {/* CATALOGO */}
    <section
      id="catalogo"
      className="flex min-h-dvh items-center bg-zinc-900 pt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="mb-10 text-center font-serif text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
          CATALOGO
        </h2>

        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => (
            <CardCatalogo
              key={s.nome}
              nome={s.nome}
              descricao={s.descricao}
              preco={s.preco}
            />
          ))}
        </div>
      </div>
    </section>

    {/* COMO FUNCIONA */}
    <section
      id="comofunciona"
      className="flex min-h-dvh items-center justify-center bg-zinc-950 pt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-center font-serif text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
          Como funciona
        </h2>
        <p className="mx-auto mb-10 mt-3 max-w-md text-center font-serif text-sm text-zinc-400 sm:text-base">
          Do primeiro contato até a entrega do seu carro.
        </p>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((p, i) => {
            const Icone = p.icone;
            return (
              <li
                key={p.titulo}
                className={`flex flex-col items-center rounded-lg border border-t-4 border-zinc-800 bg-zinc-900 p-5 text-center sm:p-6 ${p.borda}`}
              >
                <Icone className={`text-4xl ${p.cor}`} aria-hidden="true" />
                <span className="mt-4 font-serif text-sm font-medium text-zinc-500">
                  {i + 1}
                </span>
                <h3 className="mt-1 break-words font-serif text-lg font-bold uppercase tracking-wide text-white">
                  {p.titulo}
                </h3>
                <p className="mt-2 font-serif text-sm leading-relaxed text-zinc-400">
                  {p.texto}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>

    {/* CONTATO */}
    <section
      id="contato"
      className="flex min-h-dvh items-center justify-center bg-zinc-900 pt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 text-center sm:px-6">
        <h2 className="font-serif text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
          Vamos cuidar do seu carro
        </h2>
        <p className="mx-auto mt-3 max-w-md font-serif text-sm text-zinc-400 sm:text-base">
          Fale com a gente e receba um orçamento sem compromisso.
        </p>

        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá, quero um orçamento na Migliani Detail")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#009246] px-6 py-3 font-serif text-base font-medium text-white
            transition-all duration-300 hover:scale-105 hover:bg-green-600 active:scale-95
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
            sm:px-8 sm:py-4 sm:text-lg"
        >
          <FaWhatsapp className="text-2xl" aria-hidden="true" />
          CHAMAR NO WHATSAPP
        </a>

        <ul className="mt-12 flex flex-wrap justify-center gap-4">
          {contatos.map((c) => {
            const Icone = c.icone;
            const conteudo = (
              <>
                <Icone className={`text-3xl ${c.cor}`} aria-hidden="true" />
                <h3 className="mt-3 font-serif text-sm font-medium uppercase text-zinc-500">
                  {c.titulo}
                </h3>
                <p className="mt-1 break-words font-serif text-sm text-white sm:text-base">
                  {c.texto}
                </p>
              </>
            );

            const estilo =
              "flex h-full flex-col items-center rounded-lg border border-zinc-800 bg-zinc-950 p-5 transition-all duration-300 sm:p-6";

            return (
              <li key={c.titulo} className="w-full sm:w-80">
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`${estilo} hover:-translate-y-1 hover:border-zinc-600`}
                  >
                    {conteudo}
                  </a>
                ) : (
                  <div className={estilo}>{conteudo}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  </div>
);
}
