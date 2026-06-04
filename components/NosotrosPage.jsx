export default function NosotrosPage() {
  return (
    <div style={{ paddingTop: 56 }}>
      <div className="about-hero">
        <div className="sec-tag">— Quiénes somos —</div>
        <h1>Hacemos que tu marca<br/><em>deje huella</em></h1>
        <p>Somos una imprenta B2B especializada en stickers de alta precisión. Tecnología industrial, proceso simple.</p>
      </div>
      <div className="about-body">
        <div className="about-text">
          <h2>Impresión industrial, proceso simple.</h2>
          <p>Tagpack nació de una necesidad concreta: las empresas necesitaban stickers de calidad sin procesos largos, emails interminables y cotizaciones que tardaban días.</p>
          <p>Creamos una plataforma donde cualquier equipo de marketing puede subir su diseño, configurar las especificaciones y recibir su pedido en 48 horas.</p>
          <p>Más de 200 empresas en Latinoamérica ya confían en nosotros.</p>
        </div>
        <div className="vals">
          {[
            { ico: '⚡', t: 'Velocidad', d: '48h de entrega estándar desde la aprobación' },
            { ico: '🎯', t: 'Precisión', d: 'Control de calidad en cada lote de producción' },
            { ico: '🌱', t: 'Sustentabilidad', d: 'Opciones recicladas y tintas a base de agua' },
            { ico: '🤝', t: 'B2B primero', d: 'Precios por volumen y cuenta empresarial' },
          ].map(v => (
            <div className="val" key={v.t}>
              <div className="val-ico">{v.ico}</div>
              <div><div className="val-t">{v.t}</div><div className="val-d">{v.d}</div></div>
            </div>
          ))}
        </div>
      </div>
      <footer>
        <div className="fl">Tagpack</div>
        <div>© 2025 Tagpack. Todos los derechos reservados.</div>
        <div>hola@tagpack.com</div>
      </footer>
    </div>
  );
}
