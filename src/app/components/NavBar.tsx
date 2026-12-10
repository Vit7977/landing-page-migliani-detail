import Image from "next/image";
import carro from "@/src/assets/migliani-detail-carro.png";
import logoCompleta from "@/src/assets/migliani-detail-logo-completo.png";
import { IoSparklesSharp } from "react-icons/io5";
import { FaListCheck } from "react-icons/fa6";
import { TbMessageFilled } from "react-icons/tb";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between bg-zinc-950 p-2 border-b-2 border-[#ce2b37]">
      {/* BOTÃO HOME / LOGO */}
      <a href="#home" aria-label="Migliani Detail - início">
        {/* Celular: logo completa */}
        <Image
          className="block sm:hidden h-12 w-auto"
          src={logoCompleta}
          alt=""
        />

        {/* A partir de sm: carro + nome + listra */}
        <div className="hidden sm:flex items-center">
          <Image className="h-10 md:h-12 w-auto" src={carro} alt="" />
          <div className="ml-3">
            <span className="block text-white text-lg md:text-xl font-medium uppercase font-serif">
              Migliani Detail
            </span>
            <div className="mt-1 flex h-1.5">
              <div className="flex-1 bg-[#009246]"></div>
              <div className="flex-1 bg-[#f4f5f0]"></div>
              <div className="flex-1 bg-[#ce2b37]"></div>
            </div>
          </div>
        </div>
      </a>

      {/* BOTÕES -> SERVIÇOS - COMO FUNCIONA - CONTATO */}
      <div className="flex gap-1 md:gap-3 lg:gap-5 font-serif font-medium">
        <a
          href="#catalogo"
          aria-label="Catalogo"
          className="group relative rounded p-3 lg:p-2 text-white transition-all duration-300 hover:text-[#009246] hover:scale-105 hover:bg-lime-700/10 active:scale-90"
        >
          <span className="flex items-center gap-1">
            <IoSparklesSharp className="text-xl lg:text-base" />
            <span className="hidden lg:inline">CATALOGO</span>
          </span>
          <span className="absolute left-2 right-2 bottom-1 h-0.5 origin-left scale-x-0 bg-[#009246] transition-transform duration-300 group-hover:scale-x-100"></span>
        </a>

        <a
          href="#comofunciona"
          aria-label="Como funciona"
          className="group relative rounded p-3 lg:p-2 text-white transition-all duration-300 hover:text-[#f4f5f0] hover:scale-105 hover:bg-white/10 active:scale-90"
        >
          <span className="flex items-center gap-1">
            <FaListCheck className="text-xl lg:text-base" />
            <span className="hidden lg:inline">COMO FUNCIONA</span>
          </span>
          <span className="absolute left-2 right-2 bottom-1 h-0.5 origin-left scale-x-0 bg-[#f4f5f0] transition-transform duration-300 group-hover:scale-x-100"></span>
        </a>

        <a
          href="#contato"
          aria-label="Contato"
          className="group relative rounded p-3 lg:p-2 text-white transition-all duration-300 hover:text-[#ce2b37] hover:scale-105 hover:bg-red-700/10 active:scale-90"
        >
          <span className="flex items-center gap-1">
            <TbMessageFilled className="text-xl lg:text-base" />
            <span className="hidden lg:inline">CONTATO</span>
          </span>
          <span className="absolute left-2 right-2 bottom-1 h-0.5 origin-left scale-x-0 bg-[#ce2b37] transition-transform duration-300 group-hover:scale-x-100"></span>
        </a>
      </div>
    </nav>
  );
}
