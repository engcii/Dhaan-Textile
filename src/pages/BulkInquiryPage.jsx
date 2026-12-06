import { Layers, PackageCheck, Ship } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';

const VOLUME_TIERS = [
  {
    icon: Layers,
    tier: 'Boutique Starter',
    volume: '1 – 5 Rolls',
    details: 'Ideal for fashion studios, seasonal drops, and mixed fabric sample orders.',
  },
  {
    icon: PackageCheck,
    tier: 'Wholesale Tier',
    volume: '6 – 20 Rolls',
    details: 'Unlocks 10%–12% roll discounts with priority color-card matching and air freight.',
  },
  {
    icon: Ship,
    tier: 'Mill-Direct / Container',
    volume: '20+ Rolls',
    details: 'Up to 25%–35% bulk savings, custom dye-lot runs, and sea/air cargo export baling.',
  },
];

export default function BulkInquiryPage() {
  return (
    <>
      <PageHeader
        eyebrow="B2B Quotations & Custom Lots"
        title="Bulk Wholesale Inquiry"
        description="Request tiered wholesale pricing, physical shade cards, or mixed container quotes. Our form formats your order directly for instant WhatsApp quotation."
        currentPage="Bulk Inquiry"
      />

      {/* Bulk Tier Summary Strip */}
      <section className="border-b border-slate-200/80 bg-white py-12 dark:border-slate-800/80 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {VOLUME_TIERS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.tier}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-gold-600 dark:text-gold-400">
                      {item.tier}
                    </span>
                    <Icon className="h-5 w-5 text-navy-900 dark:text-gold-400" />
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-navy-900 dark:text-white">
                    {item.volume}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.details}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
