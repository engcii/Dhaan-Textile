import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { FABRIC_CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function CatalogSection({ priceVisible, setPriceVisible, onQuickView }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');

  const initialCategory =
    urlCategory && FABRIC_CATEGORIES.includes(urlCategory) ? urlCategory : 'All Fabrics';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (urlCategory && FABRIC_CATEGORIES.includes(urlCategory)) {
      setActiveCategory(urlCategory);
    } else if (!urlCategory) {
      setActiveCategory('All Fabrics');
    }
  }, [urlCategory]);

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    if (category === 'All Fabrics') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All Fabrics' || product.category === activeCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchable = [
        product.name,
        product.code,
        product.category,
        product.tagline,
        product.specs.composition,
        product.specs.weave,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All Fabrics');
    setSearchQuery('');
    searchParams.delete('category');
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <section id="catalog" className="bg-white py-12 dark:bg-navy-950 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Controls Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filter &amp; Search Bulk Inventory</span>
          </div>

          {/* Wholesale Price Visibility Toggle */}
          <div className="flex items-center gap-3 self-start rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-800 dark:bg-slate-900 md:self-auto">
            <button
              type="button"
              onClick={() => setPriceVisible((prev) => !prev)}
              aria-pressed={!priceVisible}
              className="flex items-center gap-2 text-xs font-semibold text-navy-900 dark:text-slate-100"
            >
              {priceVisible ? (
                <>
                  <Eye className="h-4 w-4 text-gold-500" />
                  <span>Showing Per-Yard &amp; Roll Prices</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-4 w-4 text-gold-500" />
                  <span>Request Wholesale Price Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Search + Category Tabs Toolbar */}
        <div className="mt-5 space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70 sm:p-5">
          {/* Search Input */}
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fabrics by name, SKU code (e.g. DT-101), or material (Silk, Diric, Nida, Lace)..."
              aria-label="Search wholesale fabrics"
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Fabric Categories"
            className="flex flex-wrap items-center gap-2"
          >
            {FABRIC_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-navy-900 text-gold-400 shadow-sm dark:bg-gold-500 dark:text-navy-950'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-gold-500/60 hover:text-navy-900 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300 dark:hover:border-gold-400 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-6 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>
            Showing{' '}
            <strong className="text-navy-900 dark:text-white">{filteredProducts.length}</strong> of{' '}
            {PRODUCTS.length} wholesale fabrics
          </span>
          {(activeCategory !== 'All Fabrics' || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-gold-600 hover:underline dark:text-gold-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                priceVisible={priceVisible}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
            <p className="font-display text-2xl font-bold text-navy-900 dark:text-white">
              No matching wholesale fabrics found
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Try another keyword or clear your category filter to view our full roll inventory.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-gold-500 dark:text-navy-950"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Show All Fabrics</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
