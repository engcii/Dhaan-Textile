import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { FABRIC_CATEGORIES } from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  const [logoError, setLogoError] = useState(false);
  const currentYear = new Date().getFullYear();

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I would like to connect with your wholesale desk.`
  );

  return (
    <footer className="border-t border-gold-500/25 bg-navy-900 text-slate-200 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-gold-500/40 bg-white">
                {!logoError ? (
                  <img
                    src={BRAND_CONFIG.logoPath}
                    alt={`${BRAND_CONFIG.name} Logo`}
                    className="h-full w-full object-cover"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <span className="font-display text-lg font-bold text-gold-400">DT</span>
                )}
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-white">
                DHAAN <span className="text-gold-400">TEXTILE</span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Xarun lagu kalsoon yahay oo iibisa Dharka Kariska ee tayada sare leh iyo sidoo kale
              Rinjiga asalka ah ee dharka lagu kariyo — jumlo iyo tafaariiqba.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Products', to: '/catalog' },
                { label: 'About DHAAN TEXTILE', to: '/about' },
                // { label: 'Bulk Inquiry Form', to: '/inquiry' },
                { label: 'Showroom & Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fabric Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Fabric Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FABRIC_CATEGORIES.filter((cat) => cat !== 'Dhammaan badeecadda').map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/catalog?category=${encodeURIComponent(cat)}`}
                    className="text-slate-300 transition-colors hover:text-gold-400"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Wholesale Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Wholesale Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{BRAND_CONFIG.location.showroom}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-gold-400"
                >
                  {BRAND_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-gold-400">
                  {BRAND_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p>Dharkaris Quruxbadan Oo Tayo Leh • Rinji Tayadiisa aad u sarayso</p>
        </div>
      </div>
    </footer>
  );
}
