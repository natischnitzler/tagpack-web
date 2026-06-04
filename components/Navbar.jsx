'use client';
import { useCart } from '@/context/CartContext';

export default function Navbar({ page, setPage }) {
  const { cart, setCartOpen } = useCart();

  return (
    <nav>
      <div className="logo" onClick={() => setPage('home')}>
        Tag<span>pack</span>
      </div>
      <div className="nav-links">
        <button className={`nav-link ${page === 'home' ? 'active' : ''}`} onClick={() => setPage('home')}>Inicio</button>
        <button className={`nav-link ${page === 'sticker' ? 'active' : ''}`} onClick={() => setPage('sticker')}>Configurar</button>
        <button className={`nav-link ${page === 'nosotros' ? 'active' : ''}`} onClick={() => setPage('nosotros')}>Nosotros</button>
      </div>
      <div className="nav-right">
        <button className="btn-login">Ingresar</button>
        <button className="btn-cart-nav" onClick={() => setCartOpen(true)}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 2h2.5l2.5 9h7l2.5-7H5" stroke="rgba(242,234,216,.7)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="8" cy="15" r="1.2" fill="rgba(242,234,216,.7)"/>
            <circle cx="13" cy="15" r="1.2" fill="rgba(242,234,216,.7)"/>
          </svg>
          {cart.length > 0 && (
            <span className="cart-badge">{cart.length}</span>
          )}
        </button>
      </div>
    </nav>
  );
}
