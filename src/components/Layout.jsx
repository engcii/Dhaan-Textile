import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import ProductQuickViewModal from './ProductQuickViewModal';
import { useDarkMode } from '../hooks/useDarkMode';

export default function Layout() {
  const { isDark, toggleDarkMode } = useDarkMode();
  const [priceVisible, setPriceVisible] = useState(true);
  const [quickViewState, setQuickViewState] = useState({
    product: null,
    color: null,
  });

  const { pathname } = useLocation();

  // Scroll to top when switching routes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const openQuickView = (product, color) => {
    setQuickViewState({ product, color });
  };

  const closeQuickView = () => {
    setQuickViewState({ product: null, color: null });
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 transition-colors duration-300 dark:bg-navy-950 dark:text-slate-100">
      <Navbar isDark={isDark} toggleDarkMode={toggleDarkMode} />

      <main className="flex-1">
        <Outlet context={{ priceVisible, setPriceVisible, openQuickView }} />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <ProductQuickViewModal
        product={quickViewState.product}
        initialColor={quickViewState.color}
        priceVisible={priceVisible}
        onClose={closeQuickView}
      />
    </div>
  );
}
