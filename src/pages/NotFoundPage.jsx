import { Link } from 'react-router-dom';
import { ArrowLeft, Layers } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-white px-4 py-20 text-center dark:bg-navy-950">
      <div className="max-w-lg">
        <span className="font-mono text-sm font-bold tracking-widest text-gold-600 dark:text-gold-400">
          404 • PAGE NOT FOUND
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy-900 dark:text-white sm:text-5xl">
          This Fabric Bolt Could Not Be Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          The page you are looking for may have moved. Return to our storefront or explore our
          wholesale fabric catalog.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 rounded-xl border border-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 transition hover:bg-gold-50 dark:text-gold-400 dark:hover:bg-gold-500/10"
          >
            <Layers className="h-4 w-4" />
            <span>Browse Wholesale Catalog</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
