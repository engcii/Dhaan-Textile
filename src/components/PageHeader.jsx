import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ eyebrow, title, description, currentPage }) {
  return (
    <section className="border-b border-slate-200/80 bg-slate-50 bg-weave-pattern py-12 dark:border-slate-800/80 dark:bg-navy-950 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium">
          <Link
            to="/"
            className="text-slate-500 transition-colors hover:text-gold-600 dark:text-slate-400 dark:hover:text-gold-400"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-navy-900 dark:text-gold-400">{currentPage}</span>
        </nav>

        <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
          {eyebrow}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
