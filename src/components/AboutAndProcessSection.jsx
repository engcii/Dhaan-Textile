import { CheckCircle, MessageSquareText, PackageCheck, Search } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const ORDER_STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Daawo Marooyinka & Faahfaahinta Tayadooda',
    description:
      'Ka dhex raadi liiskayaga qaybta marada aad u baahan tahay, eeg culeyska marada (GSM) iyo ballaca duubka, kadibna xulo midabbada ku cajabiya.',
  },
  {
    step: '02',
    icon: MessageSquareText,
    title: 'Noogu Soo Dir Xulashadaada WhatsApp-ka',
    description:
      'Guji badhanka "Dalbo Jumlad WhatsApp-ka" ee ka muuqda kaarka maro kasta, ama soo buuxi foomka dalabka adigoo ku qoraya tirada duubabka aad rabto.',
  },
  // {
  //   step: '03',
  //   icon: PackageCheck,
  //   title: 'Xaqiiji & Hel Alaabtaada',
  //   description:
  //     'Receive your proforma invoice, verify shade photos if needed, and track fast air or sea cargo delivery.',
  // },
];

export default function AboutAndProcessSection() {
  const sampleCardUrl = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I would like to request physical fabric swatches / shade cards for our boutique.`
  );

  return (
    <section
      id="about"
      className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-navy-950 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* About Us Split Layout */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
              Sooyaalkeena &amp; Farsamada
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 dark:text-white sm:text-4xl">
              {/* A Trusted Name in Women&apos;s Wholesale Textiles */}
              Shirkad Lagu Kalsoon Yahay oo Dharka Kariska &amp; Rinjiga Jumladda ah Iibisa
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Iyadoo leh ujeeddo cad oo ah inay dukaamada, harqaanleyda, iyo ganacsatada gobolka u keento dhar karis oo heer caalami ah iyo rinjigiisaba,{' '}
              <strong className="font-semibold text-navy-900 dark:text-white">DHAAN TEXTILE</strong>{' '}
              waxay diyaarisay kayd ballaaran oo ka kooban Sad Karis, Shaal &amp; Garbasar, Go&apos;yaal Suuf ah, iyo sidoo kale Rinjiga asalka ah &amp; Sodium Hydrosulfite ee dharka lagu kariyo.

            </p>
            {/* <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Whether you are sourcing 2 sample rolls for a seasonal capsule collection or mixed
              container loads for retail distribution, our wholesale desk delivers transparent
              roll lengths, dependable dye consistency, and rapid export logistics.
            </p> */}

            <ul className="mt-6 space-y-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
              {[
                'Joogtaynta midabka marada ee dalabyada xilliyeed ee soo noqnoqda ',
                'Doorasho furan oo marooyin kala duwan ah iyo qiime jaban oo duubabka ah',
                'In laguugu soo diro maro tijaabo ah iyo midabbada marka aad dalbato',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href={sampleCardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-gold-500 px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-gold-50 dark:text-gold-400 dark:hover:bg-gold-500/10"
              >
                <span>Request Wholesale Shade Cards</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* 3-Step Visual Wholesale Order Guide */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
                Simple B2B Workflow
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-navy-900 dark:text-white sm:text-3xl">
                Sida Loo Dalbado
              </h3>

              <div className="mt-6 space-y-5">
                {ORDER_STEPS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="relative flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-gold-500/60 dark:border-slate-800 dark:bg-navy-950"
                    >
                      <div className="flex flex-col items-center">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400 dark:bg-gold-500 dark:text-navy-950">
                          <Icon className="h-5 w-5" />
                        </div>
                        {idx < ORDER_STEPS.length - 1 && (
                          <span className="mt-2 hidden h-full w-px bg-gold-500/30 sm:block" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-gold-600 dark:text-gold-400">
                            STEP {item.step}
                          </span>
                        </div>
                        <h4 className="mt-0.5 font-display text-xl font-bold text-navy-900 dark:text-white">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
