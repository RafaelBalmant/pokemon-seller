import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog'
import {
  ShoppingCart,
  Heart,
  Share2,
  Shield,
  Package,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react'

const relatedCards = [
  { name: 'Charizard ex', price: 89.9, image: '🔥', rarity: 'Ultra Rare', set: 'Scarlet & Violet' },
  { name: 'Mewtwo VSTAR', price: 28.5, image: '🧬', rarity: 'Ultra Rare', set: 'Pokémon GO' },
  { name: 'Lugia V', price: 55.0, image: '🌀', rarity: 'Ultra Rare', set: 'Silver Tempest' },
  { name: 'Gengar VMAX', price: 120.0, image: '👻', rarity: 'Hyper Rare', set: 'Fusion Strike' },
]

export function CardDetailModal({ card, open, onOpenChange }) {
  if (!card) return null

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent
        className="w-[calc(100%-0.5rem)] mx-auto sm:max-w-3xl p-0 gap-0 rounded-2xl overflow-hidden max-h-[90dvh] overflow-y-auto"
        showCloseButton={false}
      >
        <div className="flex flex-col md:flex-row">
          {/* Left - Product Image */}
          <div className="relative flex items-center justify-center bg-gradient-to-br from-psyduck-yellow/20 via-bg-surface-2 to-bg-surface-2 p-8 md:p-10 min-h-[220px] md:min-h-[400px] md:w-1/2">
            <span className="text-7xl md:text-9xl">
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.name}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                '🃏'
              )}
            </span>

            {/* Arrows for navigation */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-bg-surface/80 hover:bg-bg-surface text-text-secondary rounded-full h-8 w-8"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-bg-surface/80 hover:bg-bg-surface text-text-secondary rounded-full h-8 w-8"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Right - Product Details */}
          <div className="flex flex-col p-5 md:p-8 gap-4 md:w-1/2">
            <DialogHeader className="p-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge
                      variant="outline"
                      className="border-border/50 text-[10px] text-text-secondary"
                    >
                      {card.rarity}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-border/50 text-[10px] text-text-secondary"
                    >
                      {card.setName || card.set}
                    </Badge>
                  </div>
                  <DialogTitle className="text-xl md:text-2xl font-bold text-text-primary text-left">
                    {card.name}
                  </DialogTitle>
                  <p className="text-sm text-text-secondary mt-1">Código: #151-064</p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <DialogClose>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-pokeball-red hover:bg-pokeball-red/10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </DialogClose>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-text-secondary"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-text-secondary"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </DialogHeader>

            {/* Price section */}
            <div className="flex items-baseline gap-2 py-3 border-y border-border">
              <span className="text-3xl font-bold text-psyduck-yellow">
                R$ {card.price.toFixed(2).replace('.', ',')}
              </span>
              <span className="text-sm text-text-secondary line-through">
                R$ {(card.price * 1.3).toFixed(2).replace('.', ',')}
              </span>
              <Badge className="bg-pokeball-red text-white ml-auto">-23%</Badge>
            </div>

            {/* Product Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <Shield className="h-4 w-4 text-green-500 shrink-0" />
                <span>Produto 100% original e lacrado</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <Package className="h-4 w-4 text-psyduck-orange shrink-0" />
                <span>Envio em até 24h úteis</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <BarChart3 className="h-4 w-4 text-psyduck-yellow shrink-0" />
                <span>12 vendas nos últimos 7 dias</span>
              </div>
            </div>

            {/* Seller - Plataforma */}
            <div className="flex items-center gap-3 rounded-xl bg-bg-surface p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-psyduck-yellow text-sm font-bold text-bg-primary">
                PS
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">Pokémon Seller</p>
                <p className="text-xs text-text-secondary">
                  Marketplace oficial • Compra 100% segura
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 pt-1">
              <Button className="bg-psyduck-yellow text-bg-primary hover:bg-psyduck-yellow-dark gap-2 h-10 text-sm">
                <ShoppingCart className="h-4 w-4" />
                Adicionar ao Carrinho
              </Button>
              <DialogClose asChild>
                <Button
                  variant="outline"
                  className="border-border text-text-secondary hover:text-text-primary gap-2 h-10 text-sm"
                >
                  Continuar Comprando
                </Button>
              </DialogClose>
            </div>
          </div>
        </div>

        {/* Related Cards */}
        <div className="border-t border-border p-4 md:p-6 order-3">
          <h4 className="text-sm font-semibold text-text-primary mb-3 md:mb-4">
            Você também pode gostar
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3">
            {relatedCards.map((related) => (
              <button
                key={related.name}
                className="group flex flex-col items-center rounded-xl bg-bg-surface p-3 transition-all hover:bg-bg-surface-2 hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="text-lg md:text-2xl mb-1">{related.image}</span>
                <span className="text-[10px] md:text-xs font-medium text-text-primary truncate w-full text-center group-hover:text-psyduck-yellow transition-colors">
                  {related.name}
                </span>
                <span className="text-xs font-bold text-psyduck-yellow mt-0.5">
                  R$ {related.price.toFixed(2).replace('.', ',')}
                </span>
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
