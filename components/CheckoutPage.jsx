'use client';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage({ setPage }) {
  const { cart, subtotal, clearCart } = useCart();
  const [payMethod, setPayMethod] = useState('webpay');
  const [showWP, setShowWP] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [cardNum, setCardNum] = useState('');
  const [cardExp, setCardExp] = useState('');

  const iva = subtotal * 0.19;
  const shipping = 12;
  const total = subtotal + iva + shipping;

  function formatCard(v) {
    return v.replace(/\D/g,'').substring(0,16).replace(/(.{4})/g,'$1  ').trim();
  }
  function formatExp(v) {
    const d = v.replace(/\D/g,'');
    return d.length >= 2 ? d.substring(0,2)+'/'+d.substring(2,4) : d;
  }
  function handleSuccess() {
    setShowWP(false);
    setShowSuccess(true);
  }
  function closeSuccess() {
    setShowSuccess(false);
    clearCart();
    setPage('home');
  }

  return (
    <div className="checkout-page">
      <div className="checkout-grid">
        {/* LEFT: FORM */}
        <div>
          <h1 style={{ fontFamily: 'var(--condensed)', fontSize: 36, fontWeight: 900, textTransform: 'uppercase', marginBottom: '2rem', letterSpacing: '-0.5px' }}>
            Finalizar pedido
          </h1>

          {/* Contact */}
          <div style={{ marginBottom: '2rem' }}>
            <div className="ch-sec-t">Datos de contacto</div>
            <div className="ch-row">
              <div className="ch-field"><label>Nombre</label><input className="ch-inp" placeholder="Tu nombre"/></div>
              <div className="ch-field"><label>Empresa</label><input className="ch-inp" placeholder="Razón social"/></div>
            </div>
            <div className="ch-row">
              <div className="ch-field"><label>Email</label><input className="ch-inp" type="email" placeholder="correo@empresa.com"/></div>
              <div className="ch-field"><label>Teléfono</label><input className="ch-inp" placeholder="+56 9 XXXX XXXX"/></div>
            </div>
          </div>

          {/* Shipping */}
          <div style={{ marginBottom: '2rem' }}>
            <div className="ch-sec-t">Dirección de entrega</div>
            <div className="ch-field"><label>Calle y número</label><input className="ch-inp" placeholder="Av. Providencia 1234, Of. 502"/></div>
            <div className="ch-row">
              <div className="ch-field"><label>Ciudad</label><input className="ch-inp" placeholder="Santiago"/></div>
              <div className="ch-field"><label>Región</label><input className="ch-inp" placeholder="Metropolitana"/></div>
            </div>
            <div className="ch-field"><label>Notas de entrega</label><input className="ch-inp" placeholder="Piso, portería, horario preferido..."/></div>
          </div>

          {/* Payment */}
          <div>
            <div className="ch-sec-t">Método de pago</div>
            <div className="pay-opts">
              <div className={`pay-opt${payMethod === 'webpay' ? ' sel' : ''}`} onClick={() => setPayMethod('webpay')}>
                <div className="pay-icon" style={{ background: '#c4571a', color: '#fff' }}>WP</div>
                <div><div className="pay-name">WebPay Plus</div><div className="pay-sub">Tarjeta débito o crédito · Transbank</div></div>
              </div>
              <div className={`pay-opt${payMethod === 'transfer' ? ' sel' : ''}`} onClick={() => setPayMethod('transfer')}>
                <div className="pay-icon" style={{ background: '#0b1f3a', color: '#f2ead8', fontSize: 9 }}>TRF</div>
                <div><div className="pay-name">Transferencia bancaria</div><div className="pay-sub">Banco BCI · Datos al confirmar</div></div>
              </div>
            </div>
            <button className="btn-place" onClick={() => payMethod === 'webpay' ? setShowWP(true) : handleSuccess()}>
              Confirmar pedido — ${total.toFixed(2)}
            </button>
          </div>
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div>
          <div className="ch-sec-t">Resumen del pedido</div>
          {cart.map(item => (
            <div className="os-item" key={item.id}>
              <div className="os-thumb">
                {item.img ? <img src={item.img} alt={item.name}/> : (
                  <svg width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="#e8edf5" stroke="#0b1f3a" strokeWidth="1.5"/></svg>
                )}
              </div>
              <div className="os-info">
                <div className="os-name">{item.name}</div>
                <div className="os-meta">{item.mat} · {item.qty.toLocaleString()} un.</div>
              </div>
              <div className="os-price">${item.tot.toFixed(2)}</div>
            </div>
          ))}
          <div className="order-sum">
            <div className="os-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="os-line"><span>IVA (19%)</span><span>${iva.toFixed(2)}</span></div>
            <div className="os-line"><span>Envío</span><span>${shipping.toFixed(2)}</span></div>
            <div className="os-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--cream)', fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--gray)', lineHeight: 1.7 }}>
            ⚡ Producción en 24-48h hábiles desde aprobación.<br/>
            🚚 Entrega estimada: 2-3 días hábiles.<br/>
            ✓ Revisión de arte sin costo adicional.
          </div>
        </div>
      </div>

      {/* WEBPAY MODAL */}
      {showWP && (
        <div className="wp-modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowWP(false); }}>
          <div className="wp-modal">
            <div className="wp-modal-head">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <div style={{ background: '#fff', borderRadius: 2, padding: '3px 8px', fontSize: 13, fontWeight: 800, color: '#c4571a', fontFamily: "'Barlow Condensed',sans-serif" }}>WP</div>
                <span style={{ color: '#fff', fontSize: 20, fontWeight: 900, fontFamily: "'Barlow Condensed',sans-serif", letterSpacing: 1 }}>WEBPAY PLUS</span>
              </div>
              <div className="wp-modal-title">Transbank · Pago seguro</div>
            </div>
            <div className="wp-modal-body">
              <div className="wp-card-preview">
                <div className="wp-card-chip"/>
                <div className="wp-card-num">{cardNum ? cardNum.replace(/[0-9]/g,'•').replace(/  /g,' ') : '•••• •••• •••• ••••'}</div>
                <div className="wp-card-row">
                  <div><div className="wp-card-label">Titular</div><div className="wp-card-val">TU NOMBRE</div></div>
                  <div><div className="wp-card-label">Vence</div><div className="wp-card-val">{cardExp || 'MM/AA'}</div></div>
                </div>
              </div>
              <div className="wp-fields">
                <div className="wp-field"><label>Número de tarjeta</label><input type="text" placeholder="0000  0000  0000  0000" maxLength="19" value={cardNum} onChange={e => setCardNum(formatCard(e.target.value))}/></div>
                <div className="wp-field-row">
                  <div className="wp-field"><label>Vencimiento</label><input type="text" placeholder="MM/AA" maxLength="5" value={cardExp} onChange={e => setCardExp(formatExp(e.target.value))}/></div>
                  <div className="wp-field"><label>CVV</label><input type="text" placeholder="•••" maxLength="3"/></div>
                </div>
                <div className="wp-field"><label>Nombre en la tarjeta</label><input type="text" placeholder="Como aparece en la tarjeta" style={{ letterSpacing: 'normal' }}/></div>
              </div>
              <button className="btn-wp-pay" onClick={handleSuccess}>Pagar ${total.toFixed(2)}</button>
              <div className="wp-secure">🔒 Conexión segura SSL · Transbank</div>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="success-modal">
          <div className="success-box">
            <div className="success-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" fill="#0b1f3a"/><path d="M9 16l5 5 9-10" stroke="#c4571a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h2>¡Pedido confirmado!</h2>
            <p>Tu pedido fue recibido correctamente. Recibirás un email de confirmación con los detalles y el seguimiento de tu producción.</p>
            <div className="success-order">N° PEDIDO: TGPK-2025-0847</div>
            <button className="btn-primary" onClick={closeSuccess} style={{ width: '100%' }}>Volver al inicio</button>
          </div>
        </div>
      )}
    </div>
  );
}
