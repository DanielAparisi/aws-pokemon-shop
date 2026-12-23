import type { CartItem } from '../types/pokemon'
import { CartItemRow } from './CartItemRow'

interface CartProps {
  items: CartItem[]
  totalPrice: number
  checkoutSuccess: boolean
  onRemoveItem: (id: number) => void
  onClearCart: () => void
  onCheckout: () => void
}

export function Cart({
  items,
  totalPrice,
  checkoutSuccess,
  onRemoveItem,
  onClearCart,
  onCheckout,
}: CartProps) {
  return (
    <aside className="cart">
      <h2>Tu Carrito</h2>

      {items.length === 0 ? (
        <p className="cart-empty">Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onRemove={onRemoveItem}
              />
            ))}
          </ul>

          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>${totalPrice}</span>
            </div>
            <div className="cart-actions">
              <button
                type="button"
                className="btn-checkout"
                onClick={onCheckout}
              >
                Comprar
              </button>
              <button
                type="button"
                className="btn-clear"
                onClick={onClearCart}
              >
                Vaciar carrito
              </button>
            </div>
          </div>
        </>
      )}

      {checkoutSuccess && (
        <div className="checkout-msg">¡Compra realizada con éxito!</div>
      )}
    </aside>
  )
}
