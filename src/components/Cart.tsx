import { useState } from 'react'
import type { CartItem } from '../types/pokemon'
import { CartItemRow } from './CartItemRow'

interface CartProps {
  items: CartItem[]
  totalPrice: number
  lastOrderId: string | null
  onRemoveItem: (id: number) => void
  onClearCart: () => void
  onCheckout: (customerName: string) => void
  onViewOrders: () => void
}

export function Cart({
  items,
  totalPrice,
  lastOrderId,
  onRemoveItem,
  onClearCart,
  onCheckout,
  onViewOrders,
}: CartProps) {
  const [customerName, setCustomerName] = useState('')

  function handleSubmit() {
    onCheckout(customerName)
    setCustomerName('')
  }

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

            <label className="cart-customer-label">
              <span>Nombre del entrenador</span>
              <input
                type="text"
                className="cart-customer-input"
                placeholder="Ej. Ash Ketchum (opcional)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </label>

            <div className="cart-actions">
              <button
                type="button"
                className="btn-checkout"
                onClick={handleSubmit}
              >
                Confirmar pedido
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

      {lastOrderId && (
        <div className="checkout-msg">
          <p>Pedido {lastOrderId} creado con éxito.</p>
          <button
            type="button"
            className="btn-view-orders"
            onClick={onViewOrders}
          >
            Ver estado del pedido
          </button>
        </div>
      )}
    </aside>
  )
}
