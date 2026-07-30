import { useState, useMemo, useRef } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { CardDetailModal } from '@/components/shared/CardDetailModal'
import { useCards } from '@/hooks/useCards'
import {
  Loader2,
  Search,
  SlidersHorizontal,
  Grid3X3,
  List,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
  Zap,
  Gem,
  Flame,
  X,
} from 'lucide-react'

const categories = [
  { name: 'Pokémon ex', icon: Zap, badge: 'Novo' },
  { name: 'Illustration Rare', icon: Gem },
  { name: 'Special Illustration Rare', icon: Sparkles },
  { name: 'Ultra Rare', icon: Flame },
  { name: 'Hyper Rare', icon: Star, badge: 'Gold' },
]

const categoryMap = {
  'pokemon-ex': 'Pokémon ex',
  'illustration-rare': 'Illustration Rare',
  'special-illustration-rare': 'Special Illustration Rare',
  'ultra-rare': 'Ultra Rare',
  'hyper-rare': 'Hyper Rare',
  novidades: 'Novidades',
  ofertas: 'Ofertas',
  common: 'Common',
  uncommon: 'Uncommon',
  rare: 'Rare',
  'holo-rare': 'Holo Rare',
  'reverse-holo': 'Reverse Holo',
}

export function Cards() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid')

  // Derive selectedCategories from URL
  const selectedCategories = useMemo(() => {
    const categoriaParam = searchParams.get('categorias')
    if (!categoriaParam) return []
    return categoriaParam
      .split(',')
      .map((slug) => categoryMap[slug])
      .filter(Boolean)
  }, [searchParams])

  // Page comes from URL: ?pagina=2
  const page = useMemo(() => {
    const p = parseInt(searchParams.get('pagina')) || 1
    return Math.max(1, p)
  }, [searchParams])

  const setPage = (newPage) => {
    const params = new URLSearchParams(searchParams)
    if (newPage <= 1) {
      params.delete('pagina')
    } else {
      params.set('pagina', String(newPage))
    }
    const qs = params.toString()
    navigate(qs ? `/cartas?${qs}` : '/cartas', { replace: true })
    // Scroll suave ao topo da página
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const {
    cards: apiCards,
    totalCount,
    loading,
    error,
  } = useCards({
    search: debouncedSearch,
    categories: selectedCategories,
    page,
    pageSize: 20,
  })

  const totalPages = Math.max(1, Math.ceil((totalCount || 0) / 20))
  const maxPages = Math.min(totalPages, 100)

  // Debounce search input
  const debounceRef = useRef(null)
  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => setDebouncedSearch(value), 400)
  }

  const handleCategoryClick = (name) => {
    const slug = Object.entries(categoryMap).find(([, v]) => v === name)?.[0]
    if (!slug) return
    const slugs = selectedCategories
      .map((cat) => Object.entries(categoryMap).find(([, v]) => v === cat)?.[0])
      .filter(Boolean)
    if (slugs.includes(slug)) {
      // Remove this category
      const updated = slugs.filter((s) => s !== slug)
      navigate(updated.length > 0 ? `/cartas?categorias=${updated.join(',')}` : '/cartas')
    } else {
      // Add this category
      navigate(`/cartas?categorias=${[...slugs, slug].join(',')}`)
    }
  }

  const clearFilters = () => {
    setSearch('')
    navigate('/cartas')
  }

  const hasActiveFilters = search !== '' || selectedCategories.length > 0

  const [selectedCard, setSelectedCard] = useState(null)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Catálogo de Cartas</h1>
          <p className="text-sm text-text-secondary mt-1">
            {loading
              ? 'Carregando...'
              : `${apiCards.length} de ${totalCount} resultados encontrados`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2 border-border"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtros
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 border-border"
          >
            <ChevronDown className="h-4 w-4" />
            Mais Recentes
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={`hidden sm:inline-flex ${viewMode === 'grid' ? 'text-psyduck-yellow' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={`hidden sm:inline-flex ${viewMode === 'list' ? 'text-psyduck-yellow' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar por nome, set ou raridade..."
            value={search}
            onChange={handleSearchChange}
            className="h-10 w-full rounded-lg bg-bg-surface pl-9 pr-9 text-sm"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-text-primary transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      {/* Active filters indicator */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 text-sm text-text-secondary flex-wrap">
          <span>Filtros ativos:</span>
          {selectedCategories.map((cat) => (
            <Badge
              onClick={() => handleCategoryClick(cat)}
              key={cat}
              className="bg-psyduck-yellow/20 
              text-psyduck-yellow border border-psyduck-yellow/30 gap-1 cursor-pointer hover:bg-psyduck-yellow/30 transition-all"
            >
              {cat}
              <button onClick={() => handleCategoryClick(cat)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {search && (
            <Badge className="bg-bg-surface-2 text-text-secondary border border-border gap-1">
              “{search}”
              <button onClick={() => setSearch('')}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          <button
            onClick={clearFilters}
            className="text-lg text-pokeball-red font-semibold
            hover:text-pokeball-red-dark ml-auto underline  
            cursor-pointer text-uppercase tracking-wide 
            transition-colors"
          >
            Limpar tudo
          </button>
        </div>
      )}

      {/* Category pills */}
      <div className="flex flex-wrap gap-3">
        <Badge
          className={`cursor-pointer transition-all text-base md:text-sm px-6 py-3 md:px-4 md:py-2 ${
            selectedCategories.length === 0
              ? 'bg-psyduck-yellow text-bg-primary hover:bg-psyduck-yellow-dark'
              : 'border-border text-text-secondary hover:border-psyduck-yellow/50 hover:text-psyduck-yellow'
          }`}
          variant={selectedCategories.length === 0 ? 'default' : 'outline'}
          onClick={() => navigate('/cartas')}
        >
          Todas
        </Badge>
        {categories.map((cat) => (
          <Badge
            key={cat.name}
            variant={selectedCategories.includes(cat.name) ? 'default' : 'outline'}
            className={`cursor-pointer transition-all text-base md:text-sm px-6 py-3 md:px-4 md:py-2 ${
              selectedCategories.includes(cat.name)
                ? 'bg-psyduck-yellow text-bg-primary hover:bg-psyduck-yellow-dark'
                : 'border-border text-text-secondary hover:border-psyduck-yellow/50 hover:text-psyduck-yellow'
            }`}
            onClick={() => handleCategoryClick(cat.name)}
          >
            {cat.name}
            {cat.badge && <span className="ml-1.5 text-xs text-pokeball-red">●</span>}
          </Badge>
        ))}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16">
          <Loader2 className="h-8 w-8 text-psyduck-yellow animate-spin mb-3" />
          <p className="text-sm text-text-secondary">Buscando cartas...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="text-4xl mb-4">😵</div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">Erro ao carregar cartas</h3>
          <p className="text-sm text-text-secondary mb-4">{error}</p>
          <Button
            variant="outline"
            className="border-border"
            onClick={() => window.location.reload()}
          >
            Tentar novamente
          </Button>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && apiCards.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            Nenhum resultado encontrado
          </h3>
          <p className="text-sm text-text-secondary mb-4">
            Tente ajustar sua busca ou limpar os filtros.
          </p>
          {hasActiveFilters && (
            <Button
              variant="outline"
              className="border-border"
              onClick={clearFilters}
            >
              Limpar Filtros
            </Button>
          )}
        </div>
      ) : viewMode === 'grid' && !loading && !error ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {apiCards.map((card) => (
            <button
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className="group rounded-xl border border-border bg-bg-surface p-4 transition-all hover:border-psyduck-yellow/50 hover:-translate-y-1 cursor-pointer text-left w-full"
            >
              <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-bg-surface-2 overflow-hidden">
                {card.image ? (
                  <img
                    src={card.image}
                    alt={card.name}
                    className="h-full w-full object-contain p-2"
                  />
                ) : (
                  <span className="text-5xl">🃏</span>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-text-primary group-hover:text-psyduck-yellow transition-colors text-sm leading-tight">
                    {card.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className="shrink-0 border-border/50 text-[10px] text-text-secondary"
                  >
                    {card.rarity}
                  </Badge>
                </div>
                <p className="text-xs text-text-secondary">{card.setName || card.set}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-lg font-bold text-psyduck-yellow">
                    R$ {card.price.toFixed(2).replace('.', ',')}
                  </span>
                  <Button
                    size="xs"
                    variant="ghost"
                    className="text-psyduck-yellow hover:text-psyduck-yellow-dark"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedCard(card)
                    }}
                  >
                    Adicionar
                  </Button>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : !loading && !error && viewMode === 'list' ? (
        <div className="space-y-3">
          {apiCards.map((card) => (
            <button
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className="group flex items-center gap-4 rounded-xl border border-border bg-bg-surface p-4 transition-all hover:border-psyduck-yellow/50 cursor-pointer text-left w-full"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-bg-surface-2 overflow-hidden">
                {card.image ? (
                  <img
                    src={card.imageSmall || card.image}
                    alt={card.name}
                    className="h-full w-full object-contain p-1"
                  />
                ) : (
                  <span className="text-2xl">🃏</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-text-primary group-hover:text-psyduck-yellow transition-colors text-sm truncate">
                    {card.name}
                  </h3>
                  <Badge
                    variant="outline"
                    className="shrink-0 border-border/50 text-[10px] text-text-secondary"
                  >
                    {card.rarity}
                  </Badge>
                </div>
                <p className="text-xs text-text-secondary mt-0.5">{card.setName || card.set}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-lg font-bold text-psyduck-yellow">
                  R$ {card.price.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : null}

      {/* Pagination */}
      {!loading && !error && apiCards.length > 0 && maxPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4 pb-2">
          <Button
            variant="outline"
            size="sm"
            className="border-border gap-1"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </Button>

          <div className="flex items-center gap-1 px-3">
            {Array.from({ length: maxPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === maxPages || Math.abs(p - page) <= 1)
              .map((p, idx, arr) => (
                <span
                  key={p}
                  className="flex items-center"
                >
                  {idx > 0 && arr[idx - 1] !== p - 1 && (
                    <span className="px-1 text-text-secondary text-xs">...</span>
                  )}
                  <button
                    onClick={() => setPage(p)}
                    className={`h-8 w-8 rounded-lg text-sm font-medium transition-all ${
                      p === page
                        ? 'bg-psyduck-yellow text-bg-primary'
                        : 'text-text-secondary hover:bg-bg-surface hover:text-text-primary'
                    }`}
                  >
                    {p}
                  </button>
                </span>
              ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            className="border-border gap-1"
            disabled={page >= maxPages}
            onClick={() => setPage((p) => Math.min(maxPages, p + 1))}
          >
            Próxima
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Card Detail Modal */}
      <CardDetailModal
        card={selectedCard}
        open={!!selectedCard}
        onOpenChange={(open) => {
          if (!open) setSelectedCard(null)
        }}
      />
    </div>
  )
}
