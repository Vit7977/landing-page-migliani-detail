import Link from "next/link";

export default function NotFound() {
    return ( 
        <div className="flex w-full min-h-screen bg-black flex-col items-center justify-center">
            <h1 className="text-xl font-medium text-white">PAGINA NÃO ENCONTRADA - <span className="text-red-700">404</span></h1>
            <Link 
                className="text-white text-center font-medium bg-green-900 rounded
                p-1 mt-2 min-w-30
                hover:bg-green-700 hover:scale-105 
                active:scale-90 
                transition-all duration-300" href={"/"}> 
                ← Voltar
            </Link>
        </div>
     );
}