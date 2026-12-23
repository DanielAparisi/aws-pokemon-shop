import { useEffect, useState } from 'react'
import './App.css'
import { Cart } from './components/Cart'
import { Header } from './components/Header'
import { PokemonCatalog } from './components/PokemonCatalog'
import type {
  CartItem,
  PokeApiDetailResponse,
  PokeApiListResponse,
  Pokemon,
} from './types/pokemon'

const POKEMON_LIMIT = 12

function App() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [checkoutSuccess, setCheckoutSuccess] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadPokemons() {
      try {
        setLoading(true)
        setError(null)

        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_LIMIT}`
        )
        if (!res.ok) {
          throw new Error('No se pudo conectar con PokéAPI')
        }
        const data: PokeApiListResponse = await res.json()

        const details = await Promise.all(
          data.results.map(async (item) => {
            const detailRes = await fetch(item.url)
            if (!detailRes.ok) {
              throw new Error(`Error cargando ${item.name}`)
            }
            const d: PokeApiDetailResponse = await detailRes.json()
            return {
              id: d.id,
              name: d.name,
              image:
                d.sprites.other?.['official-artwork']?.front_default ||
                d.sprites.front_default ||
                '',
              types: d.types.map((t) => t.type.name),
              price: Math.max(10, Math.round((d.base_experience ?? 60) / 2)),
            }
          })
        )

        if (!cancelled) {
          setPokemons(details)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Error inesperado al cargar'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadPokemons()
    return () => {
      cancelled = true
    }
  }, [])

  function addToCart(pokemon: Pokemon) {
    setCheckoutSuccess(false)
    setCart((prev) => {
      const existing = prev.find((item) => item.id === pokemon.id)
      if (existing) {
        return prev.map((item) =>
          item.id === pokemon.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...pokemon, quantity: 1 }]
    })
  }

  function removeFromCart(id: number) {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  function clearCart() {
    setCart([])
  }

  function handleCheckout() {
    setCart([])
    setCheckoutSuccess(true)
  }

  const filteredPokemons = pokemons.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div className="app">
      <Header totalItems={totalItems} />

      <main className="layout">
        <PokemonCatalog
          pokemons={filteredPokemons}
          search={search}
          loading={loading}
          error={error}
          onSearchChange={setSearch}
          onAddToCart={addToCart}
        />

        <Cart
          items={cart}
          totalPrice={totalPrice}
          checkoutSuccess={checkoutSuccess}
          onRemoveItem={removeFromCart}
          onClearCart={clearCart}
          onCheckout={handleCheckout}
        />
      </main>
    </div>
  )
}

export default App
