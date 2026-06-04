export default function HomePage({ setPage }) {
  return (
    <div style={{ paddingTop: 56 }}>
      {/* HERO */}
      <div className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">— Impresión B2B de precisión —</div>
          <h1 className="hero-title">
            Stickers que<br />
            <em>hablan</em><br />
            por tu marca
          </h1>
          <p className="hero-body">
            Subí tu diseño, elegí forma y material, y recibí tu pedido en 48 horas. 
            Plataforma diseñada para equipos de marketing que no tienen tiempo que perder.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => setPage('sticker')}>
              Hacer mi sticker →
            </button>
            <button className="btn-ghost" onClick={() => setPage('nosotros')}>
              Cómo funciona
            </button>
          </div>
          <div className="hero-stats">
            <div>
              <span className="stat-num">200+</span>
              <span className="stat-label">Empresas activas</span>
            </div>
            <div>
              <span className="stat-num">48H</span>
              <span className="stat-label">Entrega estándar</span>
            </div>
            <div>
              <span className="stat-num">6</span>
              <span className="stat-label">Materiales premium</span>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="sticker-wall">
            {/* Sticker 1: Holographic */}
            <div className="stk" style={{ animation: 'stkfloat 5s ease-in-out infinite' }}>
              <div className="stk-shadow"></div>
              <div className="stk-body stk-circle" style={{ width: 130, height: 130, transform: 'rotate(-4deg)', background: 'linear-gradient(135deg,#ffd700,#ff69b4,#00bfff,#ffd700)' }}>
                <svg width="130" height="130" viewBox="0 0 130 130">
                  <circle cx="65" cy="65" r="60" fill="rgba(255,255,255,0.1)"/>
                  <text x="65" y="58" fontSize="9" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontFamily="'Barlow Condensed',sans-serif" fontWeight="700" letterSpacing="2">HOLO</text>
                  <text x="65" y="78" fontSize="16" textAnchor="middle" fill="#fff" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900" letterSpacing="1">FOIL.</text>
                </svg>
              </div>
            </div>
            {/* Sticker 2: Navy rect */}
            <div className="stk" style={{ animation: 'stkfloat 6s ease-in-out infinite', animationDelay: '0.8s' }}>
              <div className="stk-shadow"></div>
              <div className="stk-body stk-round" style={{ width: 140, height: 90, transform: 'rotate(3deg)', background: '#0b1f3a' }}>
                <svg width="140" height="90" viewBox="0 0 140 90">
                  <rect width="140" height="90" rx="16" fill="#0b1f3a"/>
                  <rect x="8" y="8" width="124" height="74" rx="10" fill="none" stroke="rgba(196,87,26,.4)" strokeWidth="1.5"/>
                  <text x="70" y="42" fontSize="9" textAnchor="middle" fill="rgba(242,234,216,.4)" fontFamily="'Barlow Condensed',sans-serif" fontWeight="700" letterSpacing="3">PREMIUM</text>
                  <text x="70" y="62" fontSize="16" textAnchor="middle" fill="#c4571a" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900" letterSpacing="1">TAGPACK</text>
                </svg>
              </div>
            </div>
            {/* Sticker 3: Orange die cut */}
            <div className="stk" style={{ animation: 'stkfloat 5.5s ease-in-out infinite', animationDelay: '1.4s' }}>
              <div className="stk-shadow"></div>
              <div className="stk-body" style={{ width: 120, height: 120, transform: 'rotate(-2deg)' }}>
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <path d="M60,4 Q93,4 106,27 Q118,48 109,76 Q99,103 74,110 Q46,118 26,102 Q3,85 3,58 Q3,28 26,13 Q42,4 60,4Z" fill="#c4571a" stroke="#a03d10" strokeWidth="1.5"/>
                  <text x="60" y="56" fontSize="9" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontFamily="'Barlow Condensed',sans-serif" fontWeight="700" letterSpacing="2">DIE</text>
                  <text x="60" y="73" fontSize="18" textAnchor="middle" fill="#fff" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900">CUT</text>
                </svg>
              </div>
            </div>
            {/* Sticker 4: Cream circle */}
            <div className="stk" style={{ animation: 'stkfloat 6.5s ease-in-out infinite', animationDelay: '0.3s' }}>
              <div className="stk-shadow"></div>
              <div className="stk-body stk-circle" style={{ width: 110, height: 110, transform: 'rotate(5deg)', background: '#f2ead8' }}>
                <svg width="110" height="110" viewBox="0 0 110 110">
                  <circle cx="55" cy="55" r="50" fill="#f2ead8"/>
                  <circle cx="55" cy="55" r="44" fill="none" stroke="rgba(11,31,58,.2)" strokeWidth="1.5"/>
                  <text x="55" y="60" fontSize="13" textAnchor="middle" fill="#0b1f3a" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900" letterSpacing="1">MARCA</text>
                </svg>
              </div>
            </div>
            {/* Sticker 5: Dark premium */}
            <div className="stk" style={{ animation: 'stkfloat 5s ease-in-out infinite', animationDelay: '1.1s' }}>
              <div className="stk-shadow"></div>
              <div className="stk-body stk-circle" style={{ width: 130, height: 130, transform: 'rotate(-3deg)', background: '#0d0d0b' }}>
                <svg width="130" height="130" viewBox="0 0 130 130">
                  <circle cx="65" cy="65" r="65" fill="#0d0d0b"/>
                  <circle cx="65" cy="65" r="57" fill="none" stroke="rgba(196,87,26,.3)" strokeWidth="1.5"/>
                  <text x="65" y="58" fontSize="8" textAnchor="middle" fill="rgba(255,255,255,.3)" fontFamily="'Barlow Condensed',sans-serif" fontWeight="700" letterSpacing="3">PREMIUM</text>
                  <text x="65" y="78" fontSize="17" textAnchor="middle" fill="#c4571a" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900" letterSpacing="1">BRAND.</text>
                </svg>
              </div>
            </div>
            {/* Sticker 6: Kraft */}
            <div className="stk" style={{ animation: 'stkfloat 7s ease-in-out infinite', animationDelay: '0.6s' }}>
              <div className="stk-shadow"></div>
              <div className="stk-body stk-round" style={{ width: 110, height: 110, transform: 'rotate(2deg)', overflow: 'hidden' }}>
                <svg width="110" height="110" viewBox="0 0 110 110">
                  <defs>
                    <pattern id="kp2" patternUnits="userSpaceOnUse" width="10" height="10">
                      <rect width="10" height="10" fill="#c8a060"/>
                      <line x1="0" y1="10" x2="10" y2="0" stroke="#b89050" strokeWidth="1.2"/>
                    </pattern>
                  </defs>
                  <rect width="110" height="110" rx="16" fill="url(#kp2)"/>
                  <rect x="12" y="12" width="86" height="86" rx="10" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="1.5"/>
                  <text x="55" y="50" fontSize="8" textAnchor="middle" fill="rgba(255,255,255,.6)" fontFamily="'Barlow Condensed',sans-serif" fontWeight="700" letterSpacing="2">ECO</text>
                  <text x="55" y="68" fontSize="14" textAnchor="middle" fill="#fff" fontFamily="'Barlow Condensed',sans-serif" fontWeight="900" letterSpacing="1">KRAFT</text>
                </svg>
              </div>
            </div>
          </div>
          <div className="scene-badge">✓ Vinilo · Holográfico · Kraft · Die cut</div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="how">
        <div className="sec-tag">— Cómo funciona —</div>
        <h2 className="sec-h">Tres pasos, tu sticker listo</h2>
        <div className="steps">
          <div className="step">
            <div className="step-n">1</div>
            <div className="step-t">Subí tu diseño</div>
            <p className="step-b">PDF, AI, PNG o cualquier formato. Validación automática de calidad y tamaño.</p>
          </div>
          <div className="step">
            <div className="step-n">2</div>
            <div className="step-t">Elegí forma y material</div>
            <p className="step-b">Circular, rectangular, die cut. Vinilo mate, glossy, holográfico, kraft o transparente.</p>
          </div>
          <div className="step">
            <div className="step-n">3</div>
            <div className="step-t">Recibís en 48H</div>
            <p className="step-b">Precio calculado al instante. Entrega directa a tu empresa en toda Latinoamérica.</p>
          </div>
        </div>
      </div>

      {/* MATERIALS */}
      <div className="mats">
        <div className="sec-tag">— Materiales —</div>
        <h2 className="sec-h">Para cada necesidad</h2>
        <div className="mat-show">
          {[
            { icon: 'M', name: 'Vinilo mate', desc: 'Acabado suave, anti-UV y resistente al agua. El clásico para branding.', bg: 'rgba(255,255,255,.12)' },
            { icon: 'G', name: 'Vinilo glossy', desc: 'Alto brillo, colores vivos. Ideal para logos con mucho color y contraste.', bg: 'rgba(255,255,255,.18)' },
            { icon: 'H', name: 'Holográfico', desc: 'Efecto arcoíris premium. Para marcas que quieren impactar.', bg: 'linear-gradient(135deg,#ffd700,#ff69b4,#00bfff)' },
            { icon: 'K', name: 'Kraft reciclado', desc: '100% reciclado, certificado FSC. Compromiso sustentable.', bg: '#c49050' },
            { icon: 'T', name: 'Transparente', desc: 'Sin fondo, efecto flotante. Se integra a cualquier superficie.', bg: 'rgba(255,255,255,.05)' },
            { icon: 'P', name: 'Paper white', desc: 'Papel escribible, rústico y artesanal. Perfecto para etiquetas.', bg: '#d4c8b0' },
          ].map(m => (
            <div className="mc" key={m.name}>
              <div className="mc-icon" style={{ background: m.bg }}>{m.icon}</div>
              <div className="mc-name">{m.name}</div>
              <p className="mc-desc">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="cta">
        <h2>¿Listo para empezar?</h2>
        <p>Subí tu diseño ahora y recibí tu cotización en segundos. Sin formularios, sin esperas.</p>
        <button className="btn-primary" onClick={() => setPage('sticker')}>Hacer mi sticker →</button>
      </div>

      <footer>
        <div className="fl">Tagpack</div>
        <div>© 2025 Tagpack. Todos los derechos reservados.</div>
        <div>hola@tagpack.com</div>
      </footer>
    </div>
  );
}
