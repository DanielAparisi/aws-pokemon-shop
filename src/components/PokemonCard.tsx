import type { Pokemon } from '../types/pokemon'
import { getTypeStyle } from '../utils/typeColors'

interface PokemonCardProps {
  pokemon: Pokemon
  onAddToCart: (pokemon: Pokemon) => void
}

export function PokemonCard({ pokemon, onAddToCart }: PokemonCardProps) {
  const primaryStyle = getTypeStyle(pokemon.types[0] ?? 'normal')

  return (
    <article className="pokemon-card">
      <div
        className="pokemon-stage"
        style={{ backgroundColor: primaryStyle.bg }}
      >
        <span className="pokemon-id">
          #{String(pokemon.id).padStart(3, '0')}
        </span>
        <img className="pokemon-img" src={pokemon.image} alt={pokemon.name} />
      </div>

      <div className="pokemon-body">
        <h3 className="pokemon-name">{pokemon.name}</h3>

        <div className="pokemon-types">
          {pokemon.types.map((type) => {
            const style = getTypeStyle(type)
            return (
              <span
                key={type}
                className="type-badge"
                style={{ backgroundColor: style.bg, color: style.text }}
              >
                {type}
              </span>
            )
          })}
        </div>

        <div className="pokemon-footer">
          <span className="pokemon-price">${pokemon.price}</span>
          <button
            type="button"
            className="btn-add"
            onClick={() => onAddToCart(pokemon)}
          >
            + Añadir
          </button>
        </div>
      </div>
    </article>
  )
}
