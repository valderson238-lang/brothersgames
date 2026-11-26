import { useState } from 'react';
import { Check, MessageCircle, Plus, X } from 'lucide-react';
import { formatBRL, Product, STORE_INFO } from '../data/storeData';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, withDiscDrive: boolean) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [withDiscDrive, setWithDiscDrive] = useState(false);

  if (!product) {
    return null;
  }

  const addonPrice = product.supportsDiscDriveAddon && withDiscDrive ? product.discDriveAddonPrice ?? 650 : 0;
  const finalCashPrice = product.cashPrice + addonPrice;
  const directWhatsappMsg = encodeURIComponent(
    `Olá Brothers Games! Tenho interesse no produto: ${product.name}${
      withDiscDrive ? ' + Leitor de Disco (+ R$ 650,00)' : ''
    } (${formatBRL(finalCashPrice)} à vista). Pode confirmar disponibilidade?`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-brothers-steel border-brothers-shield relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-700 bg-[#060608]/90 text-zinc-200 transition-colors duration-150 hover:border-[#DC0A1E] hover:text-white focus-visible:outline-2 focus-visible:outline-[#DC0A1E] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative bg-[#060608] md:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden md:h-full">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
                <span>{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-zinc-200">{product.condition}</span>
              </div>

              <h3
                id="pdp-modal-title"
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl"
              >
                {product.name}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {product.description}
              </p>

              <div className="mt-6 border-t border-zinc-800 pt-5">
                <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  O que acompanha e diferenciais
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DC0A1E]" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {product.supportsDiscDriveAddon && (
                <div className="mt-6 rounded-md border border-zinc-800 bg-[#060608] p-4">
                  <label className="flex cursor-pointer items-center justify-between gap-4">
                    <div>
                      <span className="block text-sm font-semibold text-white">
                        Adicionar Leitor de Disco PS5
                      </span>
                      <span className="block text-xs text-zinc-400">
                        Adicional oficial na loja por mais R$ 650,00
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={withDiscDrive}
                      onChange={(e) => setWithDiscDrive(e.target.checked)}
                      className="h-5 w-5 accent-[#DC0A1E] cursor-pointer"
                    />
                  </label>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-zinc-800 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="block text-xs font-medium text-zinc-400">
                    À vista com desconto
                  </span>
                  <span className="font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                    {formatBRL(finalCashPrice)}
                  </span>
                </div>
                <div className="text-left sm:text-right">
                  <span className="block text-xs font-medium text-zinc-400">
                    Condição parcelada
                  </span>
                  <span className="font-mono text-sm font-semibold text-zinc-200 tabular-nums">
                    {product.installmentTotalNote}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, withDiscDrive);
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#DC0A1E] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#b80819] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Adicionar à Sacola</span>
                </button>

                <a
                  href={`${STORE_INFO.whatsappUrl}?text=${directWhatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-zinc-700 bg-[#060608] px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:border-zinc-500 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC0A1E]"
                >
                  <MessageCircle className="h-4 w-4 text-[#DC0A1E]" aria-hidden="true" />
                  <span>Tirar Dúvida</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
