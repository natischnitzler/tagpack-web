import './globals.css';

export const metadata = {
  title: 'Tagpack — Stickers de precisión',
  description: 'Impresión B2B de stickers. Subí tu diseño, elegí material y recibí en 48h.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
