import type { Pokemon } from '../types/pokemon'
import { PokemonCard } from './PokemonCard'

interface PokemonCatalogProps {
  pokemons: Pokemon[]
  search: string
  loading: boolean
  error: string | null
  onSearchChange: (value: string) => void
  onAddToCart: (pokemon: Pokemon) => void
}

export function PokemonCatalog({
  pokemons,
  search,
  loading,
  error,
  onSearchChange,
  onAddToCart,
}: PokemonCatalogProps) {
  return (
    <section>
      <div className="catalog-header">
        <h2>Catálogo</h2>
        <input
          type="text"
          className="search-input"
          placeholder="Buscar Pokémon..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {loading && (
        <div className="status-box">Cargando Pokémon desde PokéAPI...</div>
      )}

      {error && <div className="status-box">Error: {error}</div>}

      {!loading && !error && pokemons.length === 0 && (
        <div className="status-box">No se encontraron Pokémon.</div>
      )}

      {!loading && !error && pokemons.length > 0 && (
        <div className="pokemon-grid">
          {pokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  )
}
