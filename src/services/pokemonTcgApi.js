const BASE_URL = '/api/pokemon-tcg'

async function fetchCards({ page = 1, pageSize = 20, q = '' } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  })

  if (q) {
    params.set('q', q)
  }

  const response = await fetch(`${BASE_URL}/cards?${params}`)

  if (!response.ok) {
    throw new Error(`Pokémon TCG API error: ${response.status}`)
  }

  const data = await response.json()
  return data
}

async function fetchCardById(id) {
  const response = await fetch(`${BASE_URL}/cards/${id}`)

  if (!response.ok) {
    throw new Error(`Pokémon TCG API error: ${response.status}`)
  }

  const data = await response.json()
  return data.data
}

function buildQuery({ search, categories }) {
  const filters = []

  if (search) {
    filters.push(`name:"*${search}*"`)
  }

  if (categories && categories.length > 0) {
    const categoryFilters = categories.map((cat) => {
      const map = {
        'Pokémon ex': 'supertype:Pokémon AND subtypes:ex',
        'Illustration Rare': 'rarity:"Illustration Rare"',
        'Special Illustration Rare': 'rarity:"Special Illustration Rare"',
        'Ultra Rare': 'rarity:"Ultra Rare"',
        'Hyper Rare': 'rarity:"Rare Rainbow" OR rarity:"Rare Secret"',
        Promo: 'set.series:Promo',
        Treinadores: 'supertype:Trainer',
        Energias: 'supertype:Energy',
        Novidades: 'set.releaseDate:[2026-01-01 TO *]',
      }
      return map[cat] || `rarity:"${cat}"`
    })
    filters.push(`(${categoryFilters.join(' OR ')})`)
  }

  return filters.join(' AND ')
}

function parseCardData(apiCard) {
  return {
    id: apiCard.id,
    name: apiCard.name,
    setName: apiCard.set?.name || '',
    setSeries: apiCard.set?.series || '',
    price:
      apiCard.cardmarket?.prices?.averageSellPrice ||
      apiCard.tcgplayer?.prices?.holofoil?.market ||
      apiCard.tcgplayer?.prices?.normal?.market ||
      Math.random() * 100 + 10,
    rarity: apiCard.rarity || 'Common',
    image: apiCard.images?.large || apiCard.images?.small || '',
    imageSmall: apiCard.images?.small || '',
    artist: apiCard.artist || '',
    number: apiCard.number || '',
    types: apiCard.types || [],
    hp: apiCard.hp || '',
    flavorText: apiCard.flavorText || '',
    setLogo: apiCard.set?.images?.logo || '',
    setSymbol: apiCard.set?.images?.symbol || '',
    releaseDate: apiCard.set?.releaseDate || '',
  }
}

export const pokemonTcgApi = {
  fetchCards,
  fetchCardById,
  buildQuery,
  parseCardData,
}
