import { useEffect, useState } from 'react';
import { Eye, Layers, MessageCircle } from 'lucide-react';
import { buildProductOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function ProductCard({ product, priceVisible, onQuickView }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product]);

  const whatsappUrl = buildWhatsAppUrl(
    buildProductOrderMessage(product, {
      quantity: 1,
      priceVisible,
    })
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
      {/* Main Preview Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-navy-950 sm:aspect-[4/3]">
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.name} (${product.code})`}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${product.accentGradient} p-6 text-center text-white`}
          >
            <Layers className="mb-2 h-8 w-8 text-gold-300" />
            <span className="font-mono text-xs uppercase tracking-widest text-gold-200">
              {product.code}
            </span>
            <span className="mt-1 font-display text-lg font-semibold">{product.category}</span>
          </div>
        )}

        {/* Code Badge */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-lg bg-navy-900/90 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-gold-400 backdrop-blur-sm">
            {product.code}
          </span>
          {product.badge && (
            <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-950 shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        {/* Quick View Trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product, null)}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-2 text-xs font-semibold text-navy-900 shadow-md backdrop-blur-sm transition-all hover:bg-gold-500 hover:text-navy-950 focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-navy-950/90 dark:text-white dark:hover:bg-gold-500 dark:hover:text-navy-950"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>faafaahin</span>
        </button>
      </div>

      {/* Card Content: Category, Code, Name, Quick View & Order via WhatsApp */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
              {product.category}
            </span>
            <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              {product.code}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-navy-900 transition-colors group-hover:text-gold-600 dark:text-white dark:group-hover:text-gold-400">
            <button
              type="button"
              onClick={() => onQuickView(product, null)}
              className="text-left focus:outline-none"
            >
              {product.name}
            </button>
          </h3>
        </div>

        {/* Actions: Quick View & Order via WhatsApp */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onQuickView(product, null)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-gold-500 hover:bg-gold-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-gold-400"
          >
            <Eye className="h-4 w-4 text-gold-600 dark:text-gold-400" />
            <span>faafaahin</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-navy-800 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
          >
            <MessageCircle className="h-4 w-4 text-gold-400 dark:text-navy-950" />
            <span>Order via WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
