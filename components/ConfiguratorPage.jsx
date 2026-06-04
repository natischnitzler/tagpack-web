'use client';
import { useState, useRef, useCallback } from 'react';
import { useCart } from '@/context/CartContext';

const MAT_MULT = { matte: 1, glossy: 1.15, holo: 1.6, kraft: 0.9, transp: 1.1, paper: 0.85 };
const MAT_FILLS = { matte: '#f0f0ea', glossy: '#dde8f8', holo: 'url(#holo-g)', transp: 'rgba(11,31,58,0.05)', kraft: 'url(#kraft-p)', paper: '#fffff8' };
const MAT_STRKS = { matte: '#0b1f3a', glossy: '#185FA5', holo: '#D4537E', transp: '#0b1f3a', kraft: '#BA7517', paper: '#B4B2A9' };

const SHAPES = [
  { key: 'circle', label: 'Circular', svg: <svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="11" fill="#e8edf5" stroke="#0b1f3a" strokeWidth="1.5"/></svg> },
  { key: 'rect', label: 'Rect.', svg: <svg width="28" height="28" viewBox="0 0 28 28"><rect x="2" y="6" width="24" height="16" rx="3" fill="#f0f0ea" stroke="#555" strokeWidth="1.5"/></svg> },
  { key: 'hex', label: 'Hex.', svg: <svg width="28" height="28" viewBox="0 0 28 28"><polygon points="14,2 25,8 25,20 14,26 3,20 3,8" fill="#f0f0ea" stroke="#555" strokeWidth="1.5"/></svg> },
  { key: 'diecut', label: 'Die cut', svg: <svg width="28" height="28" viewBox="0 0 28 28"><path d="M14,2 Q22,2 25,9 Q28,16 23,22 Q17,28 10,25 Q3,22 2,14 Q1,7 7,4 Q10,2 14,2Z" fill="#fdf0e8" stroke="#c4571a" strokeWidth="1.5" strokeDasharray="3,2"/></svg> },
];

const MATERIALS = [
  { key: 'matte', label: 'Mate', sub: 'Suave · anti-UV', previewBg: '#f0f0ea', dotStyle: { background: '#e0e8f0', border: '2px solid #0b1f3a', color: '#0b1f3a' } },
  { key: 'glossy', label: 'Glossy', sub: 'Alto brillo', previewBg: '#e8eef8', dotStyle: { background: 'linear-gradient(135deg,#c8dcf8,#fff,#a8c8f0)', border: '2px solid #185FA5', color: '#0C447C', fontWeight: 700 } },
  { key: 'holo', label: 'Holográfico', sub: 'Premium', previewBg: '#f5eef8', dotStyle: { background: 'linear-gradient(135deg,#ffd700,#ff69b4,#00bfff,#ffd700)', border: '2px solid #D4537E', color: '#fff', fontWeight: 700 } },
  { key: 'kraft', label: 'Kraft', sub: 'Reciclado', previewBg: '#f0e8d8', dotStyle: { background: 'repeating-linear-gradient(45deg,#d4a96a,#d4a96a 3px,#c49050 3px,#c49050 6px)', border: '2px solid #BA7517', color: '#412402', fontWeight: 700 } },
  { key: 'transp', label: 'Transparente', sub: 'Sin fondo', previewBg: 'repeating-linear-gradient(45deg,#ddd 0,#ddd 4px,#eee 4px,#eee 8px)', dotStyle: { background: 'rgba(255,255,255,0.2)', border: '2px dashed #0b1f3a', color: '#0b1f3a', fontWeight: 600 } },
  { key: 'paper', label: 'Paper', sub: 'Escribible', previewBg: '#f8f8f4', dotStyle: { background: '#fffff8', border: '1.5px solid #B4B2A9', color: '#555' } },
];

const CLIPS = {
  circle: <circle cx="130" cy="130" r="120"/>,
  rect: <rect x="8" y="28" width="244" height="204" rx="16"/>,
  hex: <polygon points="130,8 228,62 228,198 130,252 32,198 32,62"/>,
  diecut: <path d="M130,8 Q202,8 230,58 Q256,104 236,166 Q214,224 160,238 Q100,254 56,220 Q6,184 6,126 Q6,60 56,28 Q92,8 130,8Z"/>,
};

function getBgEl(shapeKey, fill, stroke, isDash) {
  const props = { fill, stroke, strokeWidth: 2, ...(isDash ? { strokeDasharray: '8,4' } : {}) };
  if (shapeKey === 'circle') return <circle cx="130" cy="130" r="120" {...props}/>;
  if (shapeKey === 'rect') return <rect x="8" y="28" width="244" height="204" rx="16" {...props}/>;
  if (shapeKey === 'hex') return <polygon points="130,8 228,62 228,198 130,252 32,198 32,62" {...props}/>;
  return <path d="M130,8 Q202,8 230,58 Q256,104 236,166 Q214,224 160,238 Q100,254 56,220 Q6,184 6,126 Q6,60 56,28 Q92,8 130,8Z" {...props}/>;
}

function calcPrice(w, h, matKey, qty) {
  const disc = qty >= 5000 ? .55 : qty >= 2500 ? .65 : qty >= 1000 ? .75 : qty >= 500 ? .85 : 1;
  const unit = (w * h) / 100 * 0.8 * (MAT_MULT[matKey] || 1) * disc;
  return { unit, total: unit * qty };
}

export default function ConfiguratorPage({ setPage }) {
  const [shape, setShape] = useState('circle');
  const [matKey, setMatKey] = useState('matte');
  const [w, setW] = useState(8.5);
  const [h, setH] = useState(8.5);
  const [qty, setQty] = useState(500);
  const [imgSrc, setImgSrc] = useState('');
  const [imgName, setImgName] = useState('');
  const [imgSize, setImgSize] = useState('');
  const [notes, setNotes] = useState('');
  const [dragging, setDragging] = useState(false);
  const [added, setAdded] = useState(false);
  const fileRef = useRef(null);
  const { addToCart } = useCart();

  const matLabel = MATERIALS.find(m => m.key === matKey)?.label || 'Vinilo mate';
  const shapeLabel = SHAPES.find(s => s.key === shape)?.label || 'Circular';
  const { unit, total } = calcPrice(w, h, matKey, qty);

  const loadImg = useCallback((file) => {
    const reader = new FileReader();
    reader.onload = ev => {
      setImgSrc(ev.target.result);
      setImgName(file.name);
      setImgSize(Math.round(file.size / 1024) + ' KB');
    };
    reader.readAsDataURL(file);
  }, []);

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) loadImg(file);
  }

  function handleAddToCart() {
    addToCart({ name: 'Sticker ' + shapeLabel, mat: matLabel, matK: matKey, qty, w, h, tot: total, img: imgSrc, shapeKey: shape });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const fill = MAT_FILLS[matKey] || '#f0f0ea';
  const stroke = MAT_STRKS[matKey] || '#0b1f3a';
  const isDash = matKey === 'transp';

  return (
    <div style={{ paddingTop: 56 }}>
      <div className="configurator">
        {/* LEFT: PREVIEW */}
        <div className="cfg-left">
          <div className="cfg-plabel">— Vista previa —</div>
          <div className="canvas-wrap">
            <div className="ruler-t"><span>{w} cm</span></div>
            <div className="ruler-s"><span>{h} cm</span></div>
            <div
              className={`cfg-canvas${dragging ? ' dragging' : ''}`}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
            >
              <div className="drag-overlay"><span>Soltá tu imagen aquí</span></div>
              <svg width="260" height="260" viewBox="0 0 260 260" style={{ transition: 'all .3s' }}>
                <defs>
                  <linearGradient id="holo-g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffd700"/>
                    <stop offset="33%" stopColor="#ff69b4"/>
                    <stop offset="66%" stopColor="#00bfff"/>
                    <stop offset="100%" stopColor="#ffd700"/>
                  </linearGradient>
                  <pattern id="kraft-p" patternUnits="userSpaceOnUse" width="10" height="10">
                    <rect width="10" height="10" fill="#d4a96a"/>
                    <line x1="0" y1="10" x2="10" y2="0" stroke="#c49050" strokeWidth="1.5"/>
                  </pattern>
                  <clipPath id="sc">{CLIPS[shape]}</clipPath>
                </defs>
                {getBgEl(shape, fill, stroke, isDash)}
                {imgSrc && <image href={imgSrc} width="260" height="260" x="0" y="0" preserveAspectRatio="xMidYMid slice" clipPath="url(#sc)"/>}
                {!imgSrc && <>
                  <text x="130" y="122" fontSize="13" textAnchor="middle" fill="#aaa" fontFamily="'Barlow Condensed',sans-serif" fontWeight="700" letterSpacing="1">TU LOGO AQUÍ</text>
                  <text x="130" y="142" fontSize="10" textAnchor="middle" fill="#ccc" fontFamily="monospace">arrastrá o subí tu imagen</text>
                </>}
              </svg>
              <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={e => { const f = e.target.files[0]; if (f) loadImg(f); }}/>
            </div>
          </div>
          <div className="cfg-dims">{shapeLabel} · {w} × {h} cm · {matLabel}</div>
        </div>

        {/* RIGHT: CONTROLS */}
        <div className="cfg-right">
          {/* Upload */}
          <div className="cfg-sec">
            <div className="cfg-title">Imagen para imprimir</div>
            {!imgSrc ? (
              <div className="drop-z" onClick={() => fileRef.current?.click()}
                onDragOver={e => e.preventDefault()}
                onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f && f.type.startsWith('image/')) loadImg(f); }}>
                <h3>Subí tu diseño</h3>
                <p>Arrastrá o hacé click · PNG, PDF, AI · 300 dpi mínimo</p>
                <div className="up-cta">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1v9M4 4l2.5-3 2.5 3" stroke="#f2ead8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M1 10.5v.5A1 1 0 002 12h9a1 1 0 001-1v-.5" stroke="#f2ead8" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  Subir imagen
                </div>
                <div className="fmts">
                  {['PDF','AI','PNG','SVG','PSD'].map(f => <span className="fmt" key={f}>{f}</span>)}
                </div>
              </div>
            ) : (
              <div className="file-ok">
                <div className="fu-th"><img src={imgSrc} alt="preview"/></div>
                <div style={{ flex: 1 }}>
                  <div className="fu-nm">{imgName}</div>
                  <div className="fu-mt">{imgSize} · Cargado correctamente</div>
                  <div className="fu-badges"><span className="bok">✓ Cargado</span><span className="bamb">Tamaño aplicado</span></div>
                  <span className="chg" onClick={() => { setImgSrc(''); setImgName(''); }}>Cambiar imagen</span>
                </div>
              </div>
            )}
          </div>

          {/* Shape */}
          <div className="cfg-sec">
            <div className="cfg-title">Forma de corte</div>
            <div className="sh-grid">
              {SHAPES.map(s => (
                <div key={s.key} className={`sh${shape === s.key ? ' sel' : ''}`} onClick={() => setShape(s.key)}>
                  {s.svg}
                  <div className="shn">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Material */}
          <div className="cfg-sec">
            <div className="cfg-title">Material y acabado</div>
            <div className="mat-grid">
              {MATERIALS.map(m => (
                <div key={m.key} className={`mat${matKey === m.key ? ' sel' : ''}`} onClick={() => setMatKey(m.key)}>
                  <div className="mp" style={{ background: m.previewBg }}>
                    <div className="md" style={m.dotStyle}>LOGO</div>
                  </div>
                  <div className="ml">
                    <div className="mn">{m.label}</div>
                    <div className="ms">{m.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="cfg-sec">
            <div className="cfg-title">Dimensiones</div>
            <p style={{ fontSize: 11, color: 'var(--gray)', marginBottom: 10, fontFamily: 'var(--mono)' }}>¿De qué tamaño querés imprimir?</p>
            {imgSrc && (
              <div className="sz-det">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="#0b1f3a" strokeWidth="1.2"/><path d="M6 5.5V8" stroke="#0b1f3a" strokeWidth="1.2" strokeLinecap="round"/><circle cx="6" cy="4" r=".5" fill="#0b1f3a"/></svg>
                Detectado desde tu archivo
              </div>
            )}
            <div className="sz-inp">
              <input className="sinp" type="number" value={w} min="2" max="50" step="0.5" onChange={e => setW(parseFloat(e.target.value) || 8.5)}/>
              <span className="su">X</span>
              <input className="sinp" type="number" value={h} min="2" max="50" step="0.5" onChange={e => setH(parseFloat(e.target.value) || 8.5)}/>
              <span className="su">cm</span>
            </div>
            <p style={{ fontSize: 11, color: 'var(--gray)', marginTop: 8, fontFamily: 'var(--mono)' }}>
              La imagen a imprimir será de <strong>{w} × {h} cm</strong>.
            </p>
          </div>

          {/* Quantity */}
          <div className="cfg-sec">
            <div className="cfg-title">Cantidad</div>
            <div className="qty-row">
              {[500, 1000, 2500, 5000].map(q => (
                <div key={q} className={`qp${qty === q ? ' sel' : ''}`} onClick={() => setQty(q)}>
                  {q.toLocaleString()}
                </div>
              ))}
              <input className="qci" type="number" placeholder="Otra" min="100" step="100"
                onChange={e => { const v = parseInt(e.target.value); if (v >= 100) setQty(v); }}/>
            </div>
            <p style={{ fontSize: 11, color: 'var(--gray)', fontFamily: 'var(--mono)' }}>Mínimo 100 unidades.</p>
          </div>

          {/* Notes */}
          <div className="cfg-sec">
            <div className="cfg-title">Notas especiales</div>
            <textarea className="notes-inp" rows="3" placeholder="Barniz UV, laminado, numeración secuencial, entrega urgente..."
              value={notes} onChange={e => setNotes(e.target.value)}/>
          </div>

          {/* Sticky bottom */}
          <div className="sticky-bot">
            <div className="pr-main">
              <span className="pr-lbl">Total estimado</span>
              <span className="pr-tot">${total.toFixed(2)}</span>
            </div>
            <div className="pr-brk">${unit.toFixed(3)} por unidad · {qty.toLocaleString()} stickers · {matLabel}</div>
            <button className="btn-add" onClick={handleAddToCart}>
              {added ? '¡Agregado ✓' : `Agregar al carro — $${total.toFixed(2)}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
