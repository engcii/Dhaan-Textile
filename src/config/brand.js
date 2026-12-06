/**
 * Centralized Brand & Store Configuration for DHAAN TEXTILE.
 * Update the WhatsApp number, logo path, and store details here before deploying.
 */
export const BRAND_CONFIG = {
  name: 'DHAAN TEXTILE',
  tagline: "Dhar Karis Quruxbadan Oo Tayo Leh",
  // Replace with your active WhatsApp Business number (country code + number, NO '+' or spaces)
  // Example: '971501234567' (UAE), '252611234567' (Somalia), '447700900123' (UK)
  whatsappNumber: '+252615032905',
  whatsappDisplay: '+252 617060654 / +252 615999991',
  email: 'dhaantextile@gmail.com',
  // Replace '/logo-placeholder.svg' with '/logo.png' after placing your logo file inside /public/
  logoPath: '/dhaanlogo.png',
  location: {
    showroom: 'Muqdishu, Bakaaro, Abshirbacaadle',
    // city: 'Moggadishu, Somalia',
    shippingNote: 'Global Air & Sea Cargo Dispatch across East Africa, Middle East, Europe & North America',
  },
  businessHours: [
    { days: 'Sabti – Khamiis', hours: '7:00 AM – 5:30 PM (GST)' },
    // { days: 'Friday', hours: '2:00 PM – 8:00 PM (GST)' },
  ],
  stats: [
    { label: 'Active Fabric SKUs', value: '350+' },
    { label: 'Wholesale Buyers Served', value: '1,800+' },
    { label: 'Countries Shipped', value: '28+' },
    { label: 'Mill-Direct Savings', value: 'Up to 35%' },
  ],
};
