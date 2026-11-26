import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-zinc-800/80 bg-[#060608]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#inicio"
          className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC0A1E]"
        >
          <span className="text-brothers-chrome">BROTHERS</span>{' '}
          <span className="text-[#DC0A1E]">GAMES</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex"
        >
          <a
            href="#catalogo"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC0A1E]"
          >
            Consoles
          </a>
          <a
            href="#acervo"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC0A1E]"
          >
            Jogos e Controles
          </a>
          <a
            href="#loja"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC0A1E]"
          >
            Nossa Loja
          </a>
          <a
            href="#localizacao"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC0A1E]"
          >
            Localização
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2.5 rounded-md border border-[#DC0A1E]/70 bg-[#DC0A1E] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#b80819] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Sacola</span>
            <span className="font-mono text-xs tabular-nums">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
