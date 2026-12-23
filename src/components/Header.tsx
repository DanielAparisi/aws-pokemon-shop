interface HeaderProps {
  totalItems: number
}

export function Header({ totalItems }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-brand">
        <svg
          className="pokeball-icon"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="46" fill="#ffffff" />
          <path d="M4,50 A46,46 0 0,1 96,50 Z" fill="#ef4444" />
          <rect x="4" y="46" width="92" height="8" fill="#1e293b" />
          <circle cx="50" cy="50" r="16" fill="#1e293b" />
          <circle cx="50" cy="50" r="10" fill="#ffffff" />
        </svg>
        <div>
          <h1>PokéShop</h1>
          <p>Tienda Pokémon · AWS Workshop Demo</p>
        </div>
      </div>
      <div className="cart-badge">
        <span className="cart-badge-dot" />
        {totalItems} en el carrito
      </div>
    </header>
  )
}
