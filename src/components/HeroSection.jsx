import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, MessageCircle, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  const chatWhatsAppUrl = buildWhatsAppUrl(
    `ASC ${BRAND_CONFIG.name}, waxaan rabaa dharka kariska ah /Rinjiga ee faafaahin isii ma isiin kartaa.`
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 bg-weave-pattern pb-12 pt-6 dark:bg-navy-950 sm:pb-24 sm:pt-14 lg:pt-16"
    >
      {/* Subtle Ambient Gold/Navy Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-navy-900/10 blur-3xl dark:bg-gold-500/10"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Copy */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-white/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-navy-900 shadow-sm dark:bg-slate-900/90 dark:text-gold-400">
              <Sparkles className="h-3.5 w-3.5 text-gold-500" />
              <span>Dhar Karis &amp; Rinji Jumlo Ah</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 dark:text-white sm:text-5xl lg:text-6xl">
              Noogu Imoow Dhar Karis Quruxbadan Iyo{' '}
              <span className="relative inline-block text-gold-600 dark:text-gold-400">
                Rinji
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gold-500/40"
                />
              </span>{' '} Tayo Leh Sidoo Kalena
              <span className="relative inline-block text-gold-600 dark:text-gold-400">
                JUMLO Ah
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gold-500/40"
                />
              </span>{' '}
              {/* Oo Toos Warshadda Looga Keenay. */}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Ma raadinaysaa dhar karis qurux badan oo tayadeedu sarreyso ama rinji tayo leh oo dharka lagu kariyo? <strong className="font-semibold text-navy-900 dark:text-white"> DHAAN TEXTILE </strong>waxay kuu haysaa nashqadiihii ugu dambeeyay ee dharka kariska ah iyo rinjiga lagu kariyo!
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
              >
                <span>Eeg Nashqadaha &amp; Rinjiga</span>
                <ArrowRight className="h-4 w-4 text-gold-400 dark:text-navy-950" />
              </Link>

              <a
                href={chatWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-gold-500/80 bg-white px-7 py-3.5 text-sm font-semibold text-navy-900 transition-all hover:-translate-y-0.5 hover:bg-gold-50 focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              >
                <MessageCircle className="h-4 w-4 text-gold-600 dark:text-gold-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Quick B2B Assurances */}
            {/* <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300 sm:text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold-500" />
                <span>Verified GSM &amp; Colorfastness</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-gold-500" />
                <span>Air &amp; Sea Cargo Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-gold-500" />
                <span>Low 1-Roll MOQ Options</span>
              </div>
            </div> */}
          </div>

          {/* Right Showroom Visual Card (Shown first on mobile for instant visibility) */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Gold Corner Accent Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl border border-gold-500/30 bg-gradient-to-tr from-navy-900/5 via-transparent to-gold-500/10"
              />

              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-2xl dark:border-slate-800">
                <div className="aspect-[16/10] w-full overflow-hidden sm:aspect-[4/3]">
                  {!heroImgError ? (
                    <img
                      src="/images/hero.jpeg"
                      alt="DHAAN TEXTILE dhar karis, rinjiga kariska, iyo dunta xarunta Muqdisho"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      onError={() => setHeroImgError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-gold-700 p-8 text-center">
                      <span className="font-display text-4xl font-bold tracking-wider text-gold-400">
                        DHAAN TEXTILE
                      </span>
                      <span className="mt-2 text-sm text-slate-200">
                        Luxury Wholesale Fabrics • Silk • Diric • Chiffon • Abaya Crepe
                      </span>
                    </div>
                  )}
                </div>

                {/* Overlaid B2B Highlight Card */}
                {/* <div className="grid grid-cols-2 divide-x divide-white/15 border-t border-gold-500/30 bg-navy-900/95 px-5 py-4 text-white backdrop-blur-md sm:grid-cols-4">
                  {BRAND_CONFIG.stats.map((stat) => (
                    <div key={stat.label} className="px-2 py-1 text-center">
                      <p className="font-display text-xl font-bold text-gold-400 sm:text-2xl">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-300">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
