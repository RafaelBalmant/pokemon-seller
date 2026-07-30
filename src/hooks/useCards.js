import { useState, useEffect, useCallback } from 'react'
import { pokemonTcgApi } from '@/services/pokemonTcgApi'

export function useCards({ search, categories, page = 1, pageSize = 20 } = {}) {
  const [cards, setCards] = useState([])
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const q = pokemonTcgApi.buildQuery({ search, categories })
      const data = await pokemonTcgApi.fetchCards({ page, pageSize, q })

      const parsed = (data.data || []).map(pokemonTcgApi.parseCardData)
      setCards(parsed)
      setTotalCount(data.totalCount || parsed.length)
    } catch (err) {
      setError(err.message)
      setCards([])
      setTotalCount(0)
    } finally {
      setLoading(false)
    }
  }, [search, categories, page, pageSize])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { cards, totalCount, loading, error, refetch: fetchData }
}