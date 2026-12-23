import type { CartItem } from '../types/pokemon'

interface CartItemRowProps {
  item: CartItem
  onRemove: (id: number) => void
}

export function CartItemRow({ item, onRemove }: CartItemRowProps) {
  return (
    <li className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-info">
        <div className="cart-item-name">
          {item.name} {item.quantity > 1 ? `x${item.quantity}` : ''}
        </div>
        <div className="cart-item-price">${item.price * item.quantity}</div>
      </div>
      <button
        type="button"
        className="btn-remove"
        onClick={() => onRemove(item.id)}
      >
        Borrar
      </button>
    </li>
  )
}
