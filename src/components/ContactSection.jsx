import { useState } from 'react';
import { Clock, Globe2, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { FABRIC_CATEGORIES } from '../data/products';
import { buildInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const INITIAL_FORM = {
  name: '',
  businessName: '',
  phone: '',
  // fabricInterest: 'Silk & Satin',
  // estimatedRolls: '1 – 5 Rolls',
  message: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(buildInquiryMessage(formData));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-slate-50 py-16 dark:border-slate-800/80 dark:bg-slate-900 sm:py-24"
    >
      <div id="inquiry" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Store Location, Hours & Direct Contact */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400">
                Wholesale Desk &amp; Showroom
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 dark:text-white sm:text-4xl">
                Dalbo Qiimaha Hadda 
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
               Ma u baahan tahay nashqado gaar ah, Rinji tayadiisu aad u sarayso si toos ah whatsApp-ka ugu soo dir baahidaada ama soo booqo dukaanka.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-navy-950">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                      Showroom &amp; Dispatch Hub
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                      {BRAND_CONFIG.location.showroom}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {BRAND_CONFIG.location.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-navy-950">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                      Business Hours
                    </h3>
                    <div className="mt-1 space-y-0.5 text-sm text-slate-600 dark:text-slate-300">
                      {BRAND_CONFIG.businessHours.map((item) => (
                        <p key={item.days}>
                          <span className="font-medium text-navy-900 dark:text-slate-200">
                            {item.days}:
                          </span>{' '}
                          {item.hours}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-navy-950">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Globe2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                      Direct Channels
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <MessageCircle className="h-4 w-4 text-gold-500" />
                      <span>WhatsApp: {BRAND_CONFIG.whatsappDisplay}</span>
                    </p>
                    <p className="mt-0.5 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <Mail className="h-4 w-4 text-gold-500" />
                      <span>{BRAND_CONFIG.email}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Wholesale Inquiry Form (Formats & Sends to WhatsApp) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-navy-950 sm:p-8">
              <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
                <h3 className="font-display text-2xl font-bold text-navy-900 dark:text-white">
                  Foormka Xiriirka Tooska
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  Hoos ku buuxi dalabkaaga — wuxuu toos uga furmayaa WhatsApp-ka isagoo habaysan si dalabkaaga lagugu fuliyo si degdeg ah.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="buyer-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                    >
                      Your Name *
                    </label>
                    <input
                      id="buyer-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Halima Hassan"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="business-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                    >
                      Business Name
                    </label>
                    <input
                      id="business-name"
                      name="businessName"
                      type="text"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="e.g. Al-Noor Modest Couture"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="buyer-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="buyer-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +252 61 555 0192"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900"
                    />
                  </div>

                  {/* <div>
                    <label
                      htmlFor="fabric-interest"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                    >
                      Primary Fabric Interest
                    </label>
                    <select
                      id="fabric-interest"
                      name="fabricInterest"
                      value={formData.fabricInterest}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      {FABRIC_CATEGORIES.filter((c) => c !== 'All Fabrics').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                      <option value="Mixed Container / Multiple Categories">
                        Mixed Container / Multiple Categories
                      </option>
                    </select>
                  </div> */}
                </div>

                {/* <div>
                  <label
                    htmlFor="estimated-rolls"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Estimated Volume
                  </label>
                  <select
                    id="estimated-rolls"
                    name="estimatedRolls"
                    value={formData.estimatedRolls}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="1 – 5 Rolls">1 – 5 Rolls (Starter / Boutique)</option>
                    <option value="6 – 20 Rolls">6 – 20 Rolls (Wholesale Tier)</option>
                    <option value="20 – 50 Rolls">20 – 50 Rolls (Distributor Volume)</option>
                    <option value="50+ Rolls / Full Container">50+ Rolls / Full Container</option>
                  </select>
                </div> */}

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Faafaahin
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Halkan ku qor faafaahinta dalabka aad rabto sida rinjiga, nooca dharka , iwm"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:bg-navy-800 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
                >
                  <Send className="h-4 w-4 text-gold-400 dark:text-navy-950" />
                  <span>Whatsappka ku dir dalabka</span>
                </button>

                {submitted && (
                  <p className="rounded-xl border border-emerald-500/30 bg-emerald-50 px-4 py-2.5 text-center text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    Inquiry formatted! If WhatsApp did not open automatically, please allow pop-ups
                    for this site.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
