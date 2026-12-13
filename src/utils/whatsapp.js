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
 * Formats a structured product order inquiry for WhatsApp (supports both KARIS fabrics and RINJI dyes).
 */
export function buildProductOrderMessage(product, options = {}) {
  const { selectedColor, quantity = 1, rolls, priceVisible = true } = options;
  const qty = quantity || rolls || 1;
  const unitLabel = product.unitLabel || (product.productType === 'rinji' ? 'Baakad / KG' : 'Xirmo / Duub');

  const lines = [
    `ASC *${BRAND_CONFIG.name}*,`,
    '',
    'Waxaan rabaa faahfaahin & dalab ku saabsan badeecaddan:',
    `• *Magaca Badeecadda:* ${product.name}`,
    `• *Code:* ${product.code}`,
    `• *Qaybta:* ${product.category}`,
    `• *Tirada La Rabo:* ${qty} (${unitLabel})`,
  ];

  if (product.yardsPerRoll) {
    lines.push(`• *Qiyaasta:* ${qty * product.yardsPerRoll} Yards`);
  }

  if (selectedColor) {
    lines.push(`• *Midabka / Nashqadda La Doortay:* ${selectedColor.name}`);
  }

  if (product.moq) {
    lines.push(`• *MOQ:* ${product.moq}`);
  }

  if (priceVisible && typeof product.pricePerYard === 'number') {
    const rollText =
      typeof product.pricePerRoll === 'number'
        ? ` ($${product.pricePerRoll.toFixed(2)}/roll)`
        : '';
    lines.push(`• *Qiimaha:* $${product.pricePerYard.toFixed(2)}/yard${rollText}`);
  }

  lines.push('', 'Fadlan ii xaqiiji helitaanka iyo qiimaha jumlada. Mahadsanid!');

  return lines.join('\n');
}

/**
 * Formats the B2B Wholesale Inquiry Form submission for WhatsApp.
 */
export function buildInquiryMessage(formData) {
  const { name, businessName, phone, fabricInterest, estimatedRolls, message } = formData;

  const lines = [
    `ASC *${BRAND_CONFIG.name}*,`,
    'Waxaan soo diray *Dalab / Xiriir Cusub* oo ka yimid website-ka:',
    '',
    `• *Magaca:* ${name.trim()}`,
    `• *Magaca Ganacsiga:* ${businessName.trim() || 'Macmiil Gaar ah'}`,
    `• *Telefoonka / WhatsApp:* ${phone.trim()}`,
  ];

  if (fabricInterest) {
    lines.push(`• *Qaybta La Doortay:* ${fabricInterest}`);
  }

  if (estimatedRolls) {
    lines.push(`• *Qiyaasta Dalabka:* ${estimatedRolls}`);
  }

  lines.push(
    '',
    `*Faafaahinta:*`,
    message.trim() || 'Fadlan ii soo dir qiimaha jumlada ee dharka kariska iyo rinjiga.'
  );

  return lines.join('\n');
}
