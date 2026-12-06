import { useState } from 'react';
import { Eye, Layers, MessageCircle, PackageCheck } from 'lucide-react';
import { buildProductOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function ProductCard({ product, priceVisible, onQuickView }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || null);
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    buildProductOrderMessage(product, {
      selectedColor,
      rolls: 1,
      priceVisible,
    })
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
      {/* Fabric Preview Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-navy-950">
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.name} (${product.code}) wholesale textile`}
            loading="lazy"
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

        {/* Top Badges */}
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

        {/* Quick View Hover Trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product, selectedColor)}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-2 text-xs font-semibold text-navy-900 shadow-md backdrop-blur-sm transition-all hover:bg-gold-500 hover:text-navy-950 focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-navy-950/90 dark:text-white dark:hover:bg-gold-500 dark:hover:text-navy-950"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-400">
              {product.category}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {product.specs.gsm} • {product.specs.width.split(' ')[0]}&quot;
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-navy-900 transition-colors group-hover:text-gold-600 dark:text-white dark:group-hover:text-gold-400">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedColor)}
              className="text-left focus:outline-none"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {product.tagline}
          </p>

          {/* MOQ Badge */}
          <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg border border-gold-500/30 bg-gold-50 px-2.5 py-1 text-xs font-semibold text-navy-900 dark:bg-gold-500/10 dark:text-gold-300">
            <PackageCheck className="h-3.5 w-3.5 text-gold-600 dark:text-gold-400" />
            <span>{product.moq}</span>
          </div>

          {/* Color Swatches */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-500 dark:text-slate-400">
                Available Colors:
              </span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {selectedColor?.name}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {product.colors.map((color) => {
                const isSelected = selectedColor?.name === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    aria-label={`Select color ${color.name}`}
                    className={`h-6 w-6 rounded-full border transition-transform ${
                      isSelected
                        ? 'scale-110 ring-2 ring-gold-500 ring-offset-2 dark:ring-offset-slate-900'
                        : 'border-slate-300 hover:scale-105 dark:border-slate-600'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Pricing & WhatsApp Order Button */}
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="mb-3.5 flex items-baseline justify-between">
            {priceVisible ? (
              <>
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Wholesale Rate
                  </span>
                  <p className="text-lg font-bold text-navy-900 dark:text-white">
                    ${product.pricePerYard.toFixed(2)}
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      {' '}
                      / yard
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Roll ({product.yardsPerRoll} yds)
                  </span>
                  <p className="text-sm font-semibold text-gold-600 dark:text-gold-400">
                    ${product.pricePerRoll.toFixed(2)}
                  </p>
                </div>
              </>
            ) : (
              <div className="w-full rounded-lg bg-slate-50 px-3 py-2 text-center text-xs font-semibold text-navy-900 dark:bg-slate-800 dark:text-gold-300">
                Tiered Bulk Quote Available via WhatsApp
              </div>
            )}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-navy-800 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
          >
            <MessageCircle className="h-4 w-4 text-gold-400 dark:text-navy-950" />
            <span>Order Bulk on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
