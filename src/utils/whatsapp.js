import { BRAND_CONFIG } from '../config/brand';

/**
 * Generates a properly encoded WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message) {
  const cleanNumber = BRAND_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

/**
 * Formats a structured wholesale fabric order inquiry for WhatsApp.
 */
export function buildProductOrderMessage(product, options = {}) {
  const { selectedColor, rolls = 1, priceVisible = true } = options;

  const lines = [
    `Hello *${BRAND_CONFIG.name}* Wholesale Team,`,
    '',
    'I would like to place a bulk inquiry / order for the following fabric:',
    `• *Fabric Name:* ${product.name}`,
    `• *Product Code:* ${product.code}`,
    `• *Category:* ${product.category}`,
    `• *MOQ:* ${product.moq}`,
    `• *Requested Quantity:* ${rolls} Roll(s) (${rolls * product.yardsPerRoll} Yards approx.)`,
  ];

  if (selectedColor) {
    lines.push(`• *Preferred Color:* ${selectedColor.name}`);
  }

  if (priceVisible) {
    lines.push(`• *Listed Wholesale Rate:* $${product.pricePerYard.toFixed(2)}/yard ($${product.pricePerRoll.toFixed(2)}/roll)`);
  } else {
    lines.push('• *Pricing Request:* Please share your latest tiered wholesale quote.');
  }

  lines.push('', 'Please confirm stock availability, color card options, and shipping timeline. Thank you!');

  return lines.join('\n');
}

/**
 * Formats the B2B Wholesale Inquiry Form submission for WhatsApp.
 */
export function buildInquiryMessage(formData) {
  const { name, businessName, phone, fabricInterest, estimatedRolls, message } = formData;

  const lines = [
    `Hello *${BRAND_CONFIG.name}*,`,
    'New *Wholesale Buyer Inquiry* from your website:',
    '',
    `• *Buyer Name:* ${name.trim()}`,
    `• *Business / Boutique:* ${businessName.trim() || 'Independent Buyer'}`,
    `• *Phone / WhatsApp:* ${phone.trim()}`,
    // `• *Fabric Interest:* ${fabricInterest}`,
    // `• *Estimated Order Volume:* ${estimatedRolls || 'To be discussed'}`,
    '',
    `*Message / Requirements:*`,
    message.trim() || 'Please send your latest wholesale catalog & bulk price sheet.',
  ];

  return lines.join('\n');
}
