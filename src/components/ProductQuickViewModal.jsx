import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Layers,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Ruler,
  Scale,
  X,
} from 'lucide-react';
import { buildProductOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function ProductQuickViewModal({
  product,
  initialColor,
  priceVisible,
  onClose,
}) {
  const [selectedColor, setSelectedColor] = useState(
    initialColor || product?.colors?.[0] || null
  );
  const [rolls, setRolls] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedColor(initialColor || product?.colors?.[0] || null);
    setRolls(1);
    setImgError(false);
  }, [product, initialColor]);

  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const totalYards = rolls * product.yardsPerRoll;
  const whatsappUrl = buildWhatsAppUrl(
    buildProductOrderMessage(product, {
      selectedColor,
      rolls,
      priceVisible,
    })
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-navy-950/75 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 md:flex-row">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view modal"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md transition hover:border-gold-500 hover:text-navy-900 dark:border-slate-700 dark:bg-navy-950/90 dark:text-slate-200 dark:hover:text-gold-400"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Fabric Image & Key Badges */}
        <div className="relative flex w-full flex-col justify-between bg-slate-100 dark:bg-navy-950 md:w-5/12">
          <div className="relative aspect-[4/3] w-full flex-1 md:aspect-auto">
            {!imgError ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <div
                className={`flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-gradient-to-br ${product.accentGradient} p-6 text-center text-white`}
              >
                <Layers className="mb-2 h-10 w-10 text-gold-300" />
                <span className="font-mono text-sm text-gold-200">{product.code}</span>
                <span className="mt-1 font-display text-2xl font-bold">{product.category}</span>
              </div>
            )}

            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="rounded-lg bg-navy-900/90 px-3 py-1 font-mono text-xs font-semibold text-gold-400">
                {product.code}
              </span>
              {product.badge && (
                <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase text-navy-950">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          <div className="border-t border-slate-200 bg-white/95 p-4 dark:border-slate-800 dark:bg-navy-950">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>Ready for Immediate Bulk Dispatch</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {product.moq} • {product.yardsPerRoll} Yards per Standard Roll
            </p>
          </div>
        </div>

        {/* Right: Detailed Specs, Bulk Tiers & Order Builder */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-7">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600 dark:text-gold-400">
            {product.category}
          </span>
          <h2
            id="quick-view-title"
            className="mt-1 pr-8 font-display text-2xl font-bold text-navy-900 dark:text-white sm:text-3xl"
          >
            {product.name}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {product.description}
          </p>

          {/* Technical Fabric Specifications Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-navy-950/70">
            <div className="flex items-start gap-2.5">
              <Scale className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Fabric Weight
                </p>
                <p className="text-sm font-semibold text-navy-900 dark:text-white">
                  {product.specs.gsm}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Roll Width
                </p>
                <p className="text-sm font-semibold text-navy-900 dark:text-white">
                  {product.specs.width}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Layers className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Composition
                </p>
                <p className="text-sm font-semibold text-navy-900 dark:text-white">
                  {product.specs.composition}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Package className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
              <div>
                <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Weave &amp; Finish
                </p>
                <p className="text-sm font-semibold text-navy-900 dark:text-white">
                  {product.specs.finish}
                </p>
              </div>
            </div>
          </div>

          {/* Bulk Tier Pricing Table */}
          <div className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Bulk Tier Wholesale Pricing
            </h3>
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-navy-900 text-white dark:bg-navy-950">
                  <tr>
                    <th className="px-3.5 py-2 font-semibold">Order Volume</th>
                    <th className="px-3.5 py-2 font-semibold">Rate / Yard</th>
                    <th className="px-3.5 py-2 font-semibold">Tier Benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                  {product.bulkTiers.map((tier) => (
                    <tr key={tier.range}>
                      <td className="px-3.5 py-2 font-medium text-slate-700 dark:text-slate-200">
                        {tier.range}
                      </td>
                      <td className="px-3.5 py-2 font-bold text-navy-900 dark:text-gold-400">
                        {priceVisible ? `$${tier.pricePerYard.toFixed(2)}` : 'Request Quote'}
                      </td>
                      <td className="px-3.5 py-2 font-medium text-gold-600 dark:text-gold-400">
                        {tier.savings}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Color & Roll Quantity Picker */}
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Colorway: <span className="text-navy-900 dark:text-white">{selectedColor?.name}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const active = selectedColor?.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      title={color.name}
                      aria-label={`Choose color ${color.name}`}
                      className={`h-7 w-7 rounded-full border transition-transform ${
                        active
                          ? 'scale-110 ring-2 ring-gold-500 ring-offset-2 dark:ring-offset-slate-900'
                          : 'border-slate-300 hover:scale-105 dark:border-slate-600'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Rolls ({totalYards} yds)
              </p>
              <div className="mt-2 inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-navy-950">
                <button
                  type="button"
                  onClick={() => setRolls((r) => Math.max(1, r - 1))}
                  aria-label="Decrease roll quantity"
                  className="p-2.5 text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[3rem] text-center font-mono text-sm font-bold text-navy-900 dark:text-white">
                  {rolls}
                </span>
                <button
                  type="button"
                  onClick={() => setRolls((r) => r + 1)}
                  aria-label="Increase roll quantity"
                  className="p-2.5 text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Order Action */}
          <div className="mt-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:bg-navy-800 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
            >
              <MessageCircle className="h-5 w-5 text-gold-400 dark:text-navy-950" />
              <span>Order {rolls} Roll(s) on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
