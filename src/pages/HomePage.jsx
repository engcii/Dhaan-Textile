import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Droplets, Layers, Sparkles } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import WhyChooseSection from '../components/WhyChooseSection';
import { PRODUCTS } from '../data/products';

export default function HomePage() {
  const { priceVisible, openQuickView } = useOutletContext();
  const karisProducts = PRODUCTS.filter((item) => item.category === 'KARIS' && !item.catalogOnly).slice(0, 3);
  const featuredRinjiIds = ['dr-206', 'dr-201', 'dr-202'];
  const rinjiProducts = featuredRinjiIds
    .map((id) => PRODUCTS.find((item) => item.id === id))
    .filter(Boolean);
  const dunProducts = PRODUCTS.filter((item) => item.category === 'DUN' && !item.catalogOnly).slice(0, 3);

  return (
    <>
      <HeroSection />

      {/* Featured Karis Fabrics */}
      <section className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-navy-950 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
                <Layers className="h-3.5 w-3.5" />
                <span>Dharka Kariska Ah (KARIS)</span>
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
                Dharka Kariska ee Ugu Iibka Badan
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                Sad karis, shaal &amp; garbasar, iyo go&apos;yaal suuf ah oo si xirfadeysan loo
                kariyay, midabkooduna aan guurin.
              </p>
            </div>

            <Link
              to="/catalog?category=KARIS"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-gold-500/70 bg-gold-50 px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-gold-500 hover:text-navy-950 dark:bg-gold-500/10 dark:text-gold-400 dark:hover:bg-gold-500 dark:hover:text-navy-950 sm:self-auto"
            >
              <span>Eeg Dhammaan Dharka Kariska</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {karisProducts.map((product) => (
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

      {/* Featured Rinji / Fabric Dyes */}
      <section className="border-t border-slate-200/80 bg-slate-50/70 py-16 dark:border-slate-800/80 dark:bg-slate-900/60 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
                <Droplets className="h-3.5 w-3.5" />
                <span>Rinjiga Lagu Kariyo (RINJI)</span>
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
                Rinjiga Kariska &amp; Kiimikada Asalka Ah
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                Waxaan sidoo kale iibinnaa rinjiga tayada sare leh ee dharka lagu kariyo iyo Sodium
                Hydrosulfite (baakado iyo fuustooyin jumlo ah).
              </p>
            </div>

            <Link
              to="/catalog?category=RINJI"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-gold-500/70 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-gold-500 hover:text-navy-950 dark:bg-navy-950 dark:text-gold-400 dark:hover:bg-gold-500 dark:hover:text-navy-950 sm:self-auto"
            >
              <span>Eeg Dhammaan Rinjiga</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rinjiProducts.map((product) => (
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

      {/* Featured Dun / Twine Thread */}
      {/* <section className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-navy-950 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Dunta Kariska (DUN)</span>
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
                Dunta Xirka Kariska (210D / 24-Ply)
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                Dun adag oo madow iyo cadaan ah (500g duub &amp; kartoon jumlo ah) oo loogu
                talagalay xiridda dharka kariska iyo harqaanka.
              </p>
            </div>

            <Link
              to="/catalog?category=DUN"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-gold-500/70 bg-gold-50 px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-gold-500 hover:text-navy-950 dark:bg-gold-500/10 dark:text-gold-400 dark:hover:bg-gold-500 dark:hover:text-navy-950 sm:self-auto"
            >
              <span>Eeg Dhammaan Dunta</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dunProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                priceVisible={priceVisible}
                onQuickView={openQuickView}
              />
            ))}
          </div>
        </div>
      </section> */}

      <WhyChooseSection />
    </>
  );
}
