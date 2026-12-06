import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import WhyChooseSection from '../components/WhyChooseSection';
import { PRODUCTS } from '../data/products';

export default function HomePage() {
  const { priceVisible, openQuickView } = useOutletContext();
  const featuredProducts = PRODUCTS.slice(0, 6);

  return (
    <>
      <HeroSection />

      {/* Featured Wholesale Fabrics Preview */}
      <section className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-navy-950 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
                <Layers className="h-3.5 w-3.5" />
                <span>Curated B2B Highlights</span>
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
                Featured Wholesale Fabrics
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                Top-moving rolls ready for immediate dispatch—browse all 12 SKUs with category
                filters in our full catalog.
              </p>
            </div>

            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-gold-500/70 bg-gold-50 px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-gold-500 hover:text-navy-950 dark:bg-gold-500/10 dark:text-gold-400 dark:hover:bg-gold-500 dark:hover:text-navy-950 sm:self-auto"
            >
              <span>View Full Catalog ({PRODUCTS.length} SKUs)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                priceVisible={priceVisible}
                onQuickView={openQuickView}
              />
            ))}
          </div>
        </div>
      </section>

      <WhyChooseSection />

      {/* Bottom Bulk Inquiry Callout */}
      {/* <section className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-gold-500/35 bg-navy-900 px-6 py-12 text-white shadow-2xl sm:px-12 sm:py-14">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Container &amp; Boutique Orders</span>
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                  Ready to Source Custom Rolls or Mixed Cargo?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Submit a wholesale inquiry with your fabric preferences or learn how our 3-step
                  bulk ordering workflow works.
                </p>
              </div>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  to="/inquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
                >
                  <span>Start Bulk Inquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-gold-400 hover:text-gold-400"
                >
                  <span>How Ordering Works</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
}
