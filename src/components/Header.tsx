interface HeaderProps {
  totalItems: number
}

export function Header({ totalItems }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1>PokéShop</h1>
        <p>Demo de tienda Pokémon con PokéAPI</p>
      </div>
      <div className="cart-badge">Carrito: {totalItems} Pokémon</div>
    </header>
  )
}
