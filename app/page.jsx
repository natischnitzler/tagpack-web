'use client';
import { useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import HomePage from '@/components/HomePage';
import ConfiguratorPage from '@/components/ConfiguratorPage';
import NosotrosPage from '@/components/NosotrosPage';
import CheckoutPage from '@/components/CheckoutPage';

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <CartProvider>
      <Navbar page={page} setPage={setPage} />
      <CartDrawer setPage={setPage} />
      {page === 'home' && <HomePage setPage={setPage} />}
      {page === 'sticker' && <ConfiguratorPage setPage={setPage} />}
      {page === 'nosotros' && <NosotrosPage />}
      {page === 'checkout' && <CheckoutPage setPage={setPage} />}
    </CartProvider>
  );
}
