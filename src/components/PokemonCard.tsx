import type { Pokemon } from '../types/pokemon'

interface PokemonCardProps {
  pokemon: Pokemon
  onAddToCart: (pokemon: Pokemon) => void
}

export function PokemonCard({ pokemon, onAddToCart }: PokemonCardProps) {
  return (
    <article className="pokemon-card">
      <span className="pokemon-id">
        #{String(pokemon.id).padStart(3, '0')}
      </span>
      <img className="pokemon-img" src={pokemon.image} alt={pokemon.name} />
      <h3 className="pokemon-name">{pokemon.name}</h3>
      <div className="pokemon-types">
        {pokemon.types.map((type) => (
          <span key={type} className="type-badge">
            {type}
          </span>
        ))}
      </div>
      <p className="pokemon-price">${pokemon.price}</p>
      <button
        type="button"
        className="btn-add"
        onClick={() => onAddToCart(pokemon)}
      >
        Añadir al carrito
      </button>
    </article>
  )
}
