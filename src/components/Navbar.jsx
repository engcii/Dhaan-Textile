import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/catalog' },
  { label: 'About Us', to: '/about' },
  // { label: 'Bulk Inquiry', to: '/inquiry' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ isDark, toggleDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Asc ${BRAND_CONFIG.name}, waxaan rabaa noocayadii ugu dambeeyay ee dharka kariska ah / rinjiga fadlan faafaaahin ma siin kartaa.`
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled
          ? 'border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-navy-950/95'
          : 'border-b border-slate-100 bg-white/90 backdrop-blur-sm dark:border-slate-900 dark:bg-navy-950/90'
          }`}
      >
        {/* Top Wholesale Announcement Strip */}
        {/* <div className="bg-navy-900 px-4 py-1.5 text-center text-xs font-medium tracking-wide text-slate-100 dark:bg-slate-900">
        <span>Direct Mill Pricing for Boutiques &amp; Textile Wholesalers</span>
        <span className="mx-2 text-gold-400">•</span>
        <span className="text-gold-400">Fast Bulk Dispatch Worldwide</span>
      </div> */}

        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        >
          {/* Brand Logo & Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label={`${BRAND_CONFIG.name} Home`}
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gold-500/40 bg-white-900 shadow-sm transition-transform duration-200 dark:bg-white group-hover:scale-105">
              {!logoError ? (
                <img
                  src={BRAND_CONFIG.logoPath}
                  alt={`${BRAND_CONFIG.name} Logo`}
                  className="h-full w-full object-cover"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="font-display text-xl font-bold text-gold-400">DT</span>
              )}
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold tracking-wider text-navy-900 dark:text-white sm:text-2xl">
                DHAAN <span className="text-gold-500">TEXTILE</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                Dhar Karis Quruxbadan Oo Tayo Leh
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative py-1.5 text-sm font-semibold transition-colors ${isActive
                      ? 'text-gold-600 dark:text-gold-400'
                      : 'text-slate-700 hover:text-gold-600 dark:text-slate-200 dark:hover:text-gold-400'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-gold-500"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Actions: Theme Toggle + WhatsApp CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-slate-700 dark:bg-slate-900 dark:text-gold-400 dark:hover:border-gold-400"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-gold-500 sm:inline-flex dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
            >
              <MessageCircle className="h-4 w-4 text-gold-400 dark:text-navy-950" />
              <span>Order via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-900 transition-colors hover:border-gold-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-Out Drawer (outside header backdrop-filter stacking context) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`fixed inset-0 bg-navy-950/70 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'
            }`}
        />

        <aside
          className={`fixed inset-y-0 right-0 z-10 flex h-screen h-dvh w-80 max-w-[85vw] flex-col justify-between overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl transition-transform duration-300 ease-out dark:border-slate-800 dark:bg-navy-950 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="font-display text-xl font-bold tracking-wide text-navy-900 dark:text-white">
                  DHAAN <span className="text-gold-500">TEXTILE</span>
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Wholesale B2B Catalog
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-gold-500 hover:text-navy-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${isActive
                        ? 'bg-navy-900 text-gold-400 dark:bg-gold-500 dark:text-navy-950'
                        : 'text-slate-800 hover:bg-slate-50 hover:text-gold-600 dark:text-slate-100 dark:hover:bg-slate-900 dark:hover:text-gold-400'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <span>→</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
            >
              <MessageCircle className="h-4 w-4 text-gold-400 dark:text-navy-950" />
              <span>Order via WhatsApp</span>
            </a>
            {/* <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              {BRAND_CONFIG.whatsappDisplay}
            </p> */}
          </div>
        </aside>
      </div>
    </>
  );
}
