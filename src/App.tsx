import { useEffect, useState } from 'react'
import './App.css'
import { Cart } from './components/Cart'
import { Header } from './components/Header'
import { OrdersList } from './components/OrdersList'
import { PokemonCatalog } from './components/PokemonCatalog'
import {
  ORDER_STATUS_FLOW,
  type CartItem,
  type Order,
  type PokeApiDetailResponse,
  type PokeApiListResponse,
  type Pokemon,
} from './types/pokemon'

const POKEMON_LIMIT = 12
const ORDERS_STORAGE_KEY = 'pokeshop_orders'

function loadStoredOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Order[]) : []
  } catch {
    return []
  }
}

function App() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>(loadStoredOrders)
  const [activeTab, setActiveTab] = useState<'shop' | 'orders'>('shop')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastOrderId, setLastOrderId] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
    } catch {
      // Ignore storage quota errors
    }
  }, [orders])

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
    setLastOrderId(null)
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
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  function clearCart() {
    setCart([])
  }

  function handleCheckout(customerName: string) {
    if (cart.length === 0) return

    const orderId = `PED-${Date.now().toString().slice(-6)}`
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const createdAt = new Date().toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

    const newOrder: Order = {
      id: orderId,
      customerName: customerName.trim() || 'Entrenador',
      createdAt,
      items: cart.map((item) => ({ ...item })),
      total,
      status: 'Pendiente',
    }

    setOrders((prev) => [newOrder, ...prev])
    setCart([])
    setLastOrderId(orderId)
  }

  function handleAdvanceOrderStatus(orderId: string) {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order
        const currentIndex = ORDER_STATUS_FLOW.indexOf(order.status)
        if (currentIndex < 0 || currentIndex >= ORDER_STATUS_FLOW.length - 1) {
          return order
        }
        return {
          ...order,
          status: ORDER_STATUS_FLOW[currentIndex + 1],
        }
      })
    )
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
      <Header
        totalItems={totalItems}
        totalOrders={orders.length}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {activeTab === 'shop' ? (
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
            lastOrderId={lastOrderId}
            onRemoveItem={removeFromCart}
            onClearCart={clearCart}
            onCheckout={handleCheckout}
            onViewOrders={() => setActiveTab('orders')}
          />
        </main>
      ) : (
        <main>
          <OrdersList
            orders={orders}
            onAdvanceStatus={handleAdvanceOrderStatus}
            onBackToShop={() => setActiveTab('shop')}
          />
        </main>
      )}
    </div>
  )
}

export default App
