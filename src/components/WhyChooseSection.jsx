import { Award, Droplets, Factory, Headphones, Truck } from 'lucide-react';

const VALUE_PILLARS = [
  {
    icon: Factory,
    title: 'Xaruntayada Karinta & Diyaarinta Marada',
    description:
      'Waxaan leenahay xarun casri ah oo u gaar ah karinta iyo farsamaynta Xariirta, Korean Nida, iyo Suufka — taas oo ku siinaysa midabbo joogto ah oo aan guurin iyo marooyin tayadoodu aad u sarreyso.',
    highlight: '100% Xarun Gaar ah oo Marada Lagu Kariyo',
  },
  {
    icon: Award,
    title: 'Marooyin Tayadoodu Sarreyso',
    description:
      'Duub kasta oo maro ah waxaa si taxaddar leh looga hubiyaa culeyskiisa (GSM), inuusan midabku ka guurin marka la dhaqo, iyo inaysan dunta ama tolmadu cillad lahayn ka hor inta aan laguu soo dirin.',
    highlight: '100% Duub Kasta Waa La Tijaabiyay',
  },
  {
    icon: Droplets,
    title: 'Rinjiga Kariska ee Asalka ah',
    description:
      'Waxaan sidoo kale iibinnaa rinjiga dharka lagu kariyo iyo Sodium Hydrosulfite tayo sare leh (baakado iyo fuustooyin) oo bixiya midab dhalaalaya oo aan ka guurin.',
    highlight: '100% Rinji Aan Guurin',
  },
  // {
  //   icon: Truck,
  //   title: 'Fast Bulk & Export Delivery',
  //   description:
  //     'Reliable air freight and sea cargo dispatch with moisture-sealed export baling to East Africa, the GCC, Europe, and North America.',
  //   highlight: '24–48h Dispatch Ready',
  // },
  {
    icon: Headphones,
    title: 'Adeega Macaamiisha',
    description:
     'WhatsApp-ka si toos ah ugala xiriir khubaradayada dharka si aad u ogaato duubabka markaas diyaarka ah, u dalbato midabbada (muunadaha), laguna diyaariyo midabka gaarka ah ee aad rabto',
    highlight: '100% adeeg macamiil',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="border-t border-slate-200/80 bg-slate-50 py-16 dark:border-slate-800/80 dark:bg-slate-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
            {/* The B2B Advantage */}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 dark:text-white sm:text-4xl">
            Maxay Macaamiisheena ku doorten DHAAN TEXTILE
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Waxaan haynaa dhar karis qurux badan tayo leh sidoo kalena heer caalami ah waxaana  u adeegnaa  dukaamada iibiya taffariiqda iyo  ganacsatada jumlada ee gobolka kuwaas oo u baahan marooyin tayo leh oo aan go'in xilli kasta.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-card dark:border-slate-800 dark:bg-navy-950"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 transition-transform duration-300 group-hover:scale-105 dark:bg-gold-500/15">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                    {item.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
