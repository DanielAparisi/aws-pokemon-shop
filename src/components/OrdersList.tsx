import { ORDER_STATUS_FLOW, type Order, type OrderStatus } from '../types/pokemon'

interface OrdersListProps {
  orders: Order[]
  onAdvanceStatus: (orderId: string) => void
  onBackToShop: () => void
}

const STATUS_CLASS: Record<OrderStatus, string> = {
  Pendiente: 'status-pending',
  Preparando: 'status-preparing',
  Enviado: 'status-shipped',
  Entregado: 'status-delivered',
}

export function OrdersList({
  orders,
  onAdvanceStatus,
  onBackToShop,
}: OrdersListProps) {
  if (orders.length === 0) {
    return (
      <section className="orders-section">
        <div className="orders-header">
          <h2>Mis Pedidos</h2>
        </div>
        <div className="status-box">
          <p>Todavía no has realizado ningún pedido.</p>
          <button
            type="button"
            className="btn-add orders-empty-btn"
            onClick={onBackToShop}
          >
            Ir a la tienda
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="orders-section">
      <div className="orders-header">
        <h2>Mis Pedidos ({orders.length})</h2>
        <p className="orders-subtitle">
          Consulta el estado de tus compras en tiempo real
        </p>
      </div>

      <div className="orders-list">
        {orders.map((order) => {
          const currentStep = ORDER_STATUS_FLOW.indexOf(order.status)
          const isDelivered = order.status === 'Entregado'

          return (
            <article key={order.id} className="order-card">
              <div className="order-card-top">
                <div>
                  <span className="order-id">{order.id}</span>
                  <p className="order-meta">
                    {order.customerName} · {order.createdAt}
                  </p>
                </div>
                <span className={`order-status-badge ${STATUS_CLASS[order.status]}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-steps" aria-label="Progreso del pedido">
                {ORDER_STATUS_FLOW.map((step, index) => {
                  const done = index <= currentStep
                  return (
                    <div
                      key={step}
                      className={`order-step ${done ? 'order-step-done' : ''}`}
                    >
                      <span className="order-step-dot" />
                      <span className="order-step-label">{step}</span>
                    </div>
                  )
                })}
              </div>

              <ul className="order-items">
                {order.items.map((item) => (
                  <li key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <span className="order-item-name">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="order-item-price">
                      ${item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="order-card-footer">
                <div className="order-total">
                  Total: <strong>${order.total}</strong>
                </div>
                {!isDelivered && (
                  <button
                    type="button"
                    className="btn-advance"
                    onClick={() => onAdvanceStatus(order.id)}
                  >
                    Avanzar estado
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
