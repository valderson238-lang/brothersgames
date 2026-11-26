import { FormEvent, useState } from 'react';
import { CheckCircle2, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatBRL, Product, STORE_INFO } from '../data/storeData';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  product: Product;
  withDiscDrive: boolean;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [paymentMode, setPaymentMode] = useState<'avista' | 'cartao'>('avista');
  const [customerName, setCustomerName] = useState('');
  const [customerNeighborhood, setCustomerNeighborhood] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [confirmedSummary, setConfirmedSummary] = useState<{
    name: string;
    total: number;
    paymentLabel: string;
    whatsappLink: string;
  } | null>(null);

  if (!isOpen) {
    return null;
  }

  const getItemUnitCash = (item: CartItem) =>
    item.product.cashPrice +
    (item.product.supportsDiscDriveAddon && item.withDiscDrive
      ? item.product.discDriveAddonPrice ?? 650
      : 0);

  const cashSubtotal = items.reduce((acc, item) => acc + getItemUnitCash(item) * item.quantity, 0);

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const cleanName = customerName.trim() || 'Cliente';
    const cleanCity = customerNeighborhood.trim() || 'Baixo Guandu - ES';
    const paymentLabel =
      paymentMode === 'avista' ? 'À vista com desconto (PIX / Dinheiro)' : 'Parcelado até 12x no cartão';

    const lines = items.map((item) => {
      const addonLabel = item.withDiscDrive ? ' + Leitor de Disco' : '';
      const unitCash = getItemUnitCash(item);
      return `- ${item.quantity}x ${item.product.name}${addonLabel} (${formatBRL(unitCash)} à vista | ${item.product.installmentTotalNote})`;
    });

    const msg = [
      `Olá *Brothers Games*! Gostaria de reservar/consultar este pedido pelo site:`,
      ``,
      `*Cliente:* ${cleanName}`,
      `*Cidade / Bairro:* ${cleanCity}`,
      `*Forma de pagamento:* ${paymentLabel}`,
      ``,
      `*Itens:*`,
      ...lines,
      ``,
      `*Total à vista estimado:* ${formatBRL(cashSubtotal)}`,
      customerNotes.trim() ? `*Observações:* ${customerNotes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappLink = `${STORE_INFO.whatsappUrl}?text=${encodeURIComponent(msg)}`;
    const randomOrderCode = `BG-${Math.floor(1000 + Math.random() * 9000)}`;

    setConfirmedOrderId(randomOrderCode);
    setConfirmedSummary({
      name: cleanName,
      total: cashSubtotal,
      paymentLabel,
      whatsappLink,
    });
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras Brothers Games"
      onClick={onClose}
    >
      <div
        className="bg-brothers-steel flex h-full w-full max-w-md flex-col border-l border-zinc-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white uppercase">
              Sua Sacola
            </h2>
            <p className="text-xs text-zinc-400">
              Reserve online e finalize com atendimento direto
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-[#060608] text-zinc-300 transition-colors hover:border-[#DC0A1E] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrderId && confirmedSummary ? (
            <div className="rounded-lg border border-zinc-800 bg-[#060608] p-6">
              <div className="flex items-center gap-3 text-white">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#DC0A1E]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-medium text-zinc-400">
                    Resumo preparado
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase">
                    Pedido #{confirmedOrderId}
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-zinc-800 pt-4 text-sm text-zinc-300">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Cliente</span>
                  <span className="font-medium text-white">{confirmedSummary.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Pagamento</span>
                  <span className="font-medium text-white">{confirmedSummary.paymentLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Total à vista</span>
                  <span className="font-mono font-bold text-white tabular-nums">
                    {formatBRL(confirmedSummary.total)}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-zinc-400">
                Clique abaixo para enviar sua lista pronta diretamente para o WhatsApp oficial da Brothers Games e confirmar estoque imediato.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={confirmedSummary.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#DC0A1E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b80819]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar Pedido no WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrderId(null);
                    setConfirmedSummary(null);
                    onClose();
                  }}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-900 cursor-pointer"
                >
                  Continuar Navegando
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-xl font-bold text-zinc-200 uppercase">
                Sua sacola está vazia
              </p>
              <p className="mt-2 max-w-xs text-sm text-zinc-400">
                Escolha um PlayStation 5, PlayStation 4, Xbox 360 ou jogos do nosso acervo para montar seu orçamento.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[40px] items-center justify-center rounded-md border border-zinc-700 bg-[#060608] px-5 py-2 text-sm font-semibold text-white hover:border-[#DC0A1E] cursor-pointer"
              >
                Explorar Catálogo
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const unitPrice = getItemUnitCash(item);
                return (
                  <div
                    key={item.key}
                    className="flex gap-4 rounded-md border border-zinc-800 bg-[#060608] p-3.5"
                  >
                    <div className="h-20 w-16 shrink-0 overflow-hidden rounded bg-zinc-900">
                      <ResilientImage
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="truncate text-sm font-semibold text-white">
                            {item.product.name}
                          </h4>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {item.product.condition}
                            {item.withDiscDrive ? ' · + Leitor de Disco' : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remover ${item.product.name}`}
                          className="p-1 text-zinc-500 transition-colors hover:text-[#DC0A1E] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded border border-zinc-800 bg-[#0d0d11]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Diminuir quantidade"
                            className="flex h-8 w-8 items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs font-semibold text-white tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Aumentar quantidade"
                            className="flex h-8 w-8 items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-bold text-white tabular-nums">
                          {formatBRL(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <form id="checkout-form" onSubmit={handleSubmitOrder} className="mt-6 space-y-4 border-t border-zinc-800 pt-5">
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Preferência de pagamento
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMode('avista')}
                      className={`min-h-[40px] rounded-md border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        paymentMode === 'avista'
                          ? 'border-[#DC0A1E] bg-[#DC0A1E]/15 text-white'
                          : 'border-zinc-800 bg-[#060608] text-zinc-400 hover:text-white'
                      }`}
                    >
                      À vista c/ desconto
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMode('cartao')}
                      className={`min-h-[40px] rounded-md border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        paymentMode === 'cartao'
                          ? 'border-[#DC0A1E] bg-[#DC0A1E]/15 text-white'
                          : 'border-zinc-800 bg-[#060608] text-zinc-400 hover:text-white'
                      }`}
                    >
                      Cartão até 12x
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="customer-name" className="block text-xs font-medium text-zinc-300">
                    Seu Nome
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: Lucas Almeida"
                    className="mt-1.5 w-full rounded-md border border-zinc-800 bg-[#060608] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#DC0A1E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="customer-city" className="block text-xs font-medium text-zinc-300">
                    Cidade ou Bairro
                  </label>
                  <input
                    id="customer-city"
                    type="text"
                    required
                    value={customerNeighborhood}
                    onChange={(e) => setCustomerNeighborhood(e.target.value)}
                    placeholder="Ex: Centro, Baixo Guandu - ES"
                    className="mt-1.5 w-full rounded-md border border-zinc-800 bg-[#060608] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#DC0A1E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="customer-notes" className="block text-xs font-medium text-zinc-300">
                    Jogos de interesse ou observações (opcional)
                  </label>
                  <textarea
                    id="customer-notes"
                    rows={2}
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="Ex: Gostaria de saber se tem FIFA ou GTA V disponível..."
                    className="mt-1.5 w-full rounded-md border border-zinc-800 bg-[#060608] px-3.5 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-[#DC0A1E] focus:outline-none"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {items.length > 0 && !confirmedOrderId && (
          <div className="border-t border-zinc-800 bg-[#060608] px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-zinc-400">Subtotal à vista</span>
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {formatBRL(cashSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-500">
              Ou consulte condições em até 12x direto no cartão.
            </p>
            <button
              type="submit"
              form="checkout-form"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#DC0A1E] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#b80819] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Finalizar Reserva pelo WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
