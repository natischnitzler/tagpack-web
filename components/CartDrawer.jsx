'use client';
import { useCart } from '@/context/CartContext';

export default function CartDrawer({ setPage }) {
  const { cart, cartOpen, setCartOpen, removeItem, subtotal } = useCart();

  function goCheckout() {
    setCartOpen(false);
    setPage('checkout');
  }

  return (
    <>
      <div className={`cart-overlay${cartOpen ? ' open' : ''}`} onClick={() => setCartOpen(false)}/>
      <div className={`cart-drawer${cartOpen ? ' open' : ''}`}>
        <div className="cart-head">
          <h2>Tu carrito</h2>
          <div className="cart-close" onClick={() => setCartOpen(false)}>✕</div>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M6 6h4.5l6 24h21l4.5-18H13.5" stroke="#c0b0a0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="21" cy="39" r="3" fill="#c0b0a0"/>
                <circle cx="36" cy="39" r="3" fill="#c0b0a0"/>
              </svg>
              <p style={{ fontSize: 14, marginTop: '.5rem', fontFamily: "'Barlow Condensed',sans-serif", textTransform: 'uppercase', letterSpacing: '.5px' }}>Tu carrito está vacío</p>
              <p style={{ fontSize: 11, marginTop: '.25rem', fontFamily: 'var(--mono)' }}>Diseñá tu primer sticker</p>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="ci-thumb">
                  {item.img ? <img src={item.img} alt={item.name}/> : (
                    <svg width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="#e8edf5" stroke="#0b1f3a" strokeWidth="1.5"/></svg>
                  )}
                </div>
                <div className="ci-info">
                  <div className="ci-name">{item.name}</div>
                  <div className="ci-meta">{item.mat} · {item.w}×{item.h}cm · {item.qty.toLocaleString()} un.</div>
                  <div className="ci-price">${item.tot.toFixed(2)}</div>
                  <span className="ci-remove" onClick={() => removeItem(item.id)}>Eliminar</span>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-foot">
            <div className="cart-subtotal"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="cart-total"><span>Total estimado</span><span>${subtotal.toFixed(2)}</span></div>
            <button className="btn-checkout" onClick={goCheckout}>Finalizar pedido →</button>
          </div>
        )}
      </div>
    </>
  );
}
