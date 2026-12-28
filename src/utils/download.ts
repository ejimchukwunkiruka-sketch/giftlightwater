export const WHATSAPP_NUMBER = '2347069019714';
export const PHONE_DISPLAY = '0706 901 9714';
export const PHONE_TEL_LINK = 'tel:+2347069019714';
export const FACTORY_EMAIL = 'giftnkiruka1@gmail.com';
export const FACTORY_LOCATION = 'Abakaliki, Ebonyi State, Nigeria';
export const DEFAULT_REFERRAL_CODE = 'GIFTNKIRUKA';
export const SHORT_LINK_NAME = 'giftlightwater';

export function downloadImage(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function buildReferralLink(code: string = DEFAULT_REFERRAL_CODE): string {
  const cleanCode = code.trim().toUpperCase() || DEFAULT_REFERRAL_CODE;
  if (typeof window === 'undefined') {
    return `/?ref=${encodeURIComponent(cleanCode)}`;
  }
  return `${window.location.origin}/?ref=${encodeURIComponent(cleanCode)}`;
}

export interface WhatsAppOrderLine {
  name: string;
  quantity: number;
  unitPrice: number;
}

export function buildWhatsAppOrderUrl(params: {
  items: WhatsAppOrderLine[];
  customerName?: string;
  customerPhone?: string;
  deliveryAddress?: string;
  notes?: string;
  referralCode?: string;
  orderId?: string;
}): string {
  const lines: string[] = [
    'Hello Gift & Light Water Factory (Abakaliki), I would like to place an order:',
    '',
  ];

  if (params.orderId) {
    lines.push(`Order Ref: ${params.orderId}`);
  }

  let total = 0;
  if (params.items.length > 0) {
    lines.push('Items:');
    params.items.forEach((item) => {
      const subtotal = item.quantity * item.unitPrice;
      total += subtotal;
      lines.push(
        `- ${item.name} x${item.quantity} (${formatNaira(subtotal)})`
      );
    });
    lines.push('');
    lines.push(`Total Amount: ${formatNaira(total)}`);
  } else {
    lines.push('Product Enquiry: Sachet Water & Bottled Water (Bulk / Retail)');
  }

  if (params.customerName?.trim()) {
    lines.push(`Name: ${params.customerName.trim()}`);
  }
  if (params.customerPhone?.trim()) {
    lines.push(`Phone: ${params.customerPhone.trim()}`);
  }
  if (params.deliveryAddress?.trim()) {
    lines.push(`Delivery Location: ${params.deliveryAddress.trim()}`);
  }
  if (params.referralCode?.trim()) {
    lines.push(`Referral Code: ${params.referralCode.trim().toUpperCase()}`);
  }
  if (params.notes?.trim()) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }

  lines.push('');
  lines.push('Please confirm availability and delivery time.');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppChatUrl(customText?: string): string {
  const text =
    customText ||
    'Hello Gift & Light Water Factory Abakaliki, I want to enquire about pure sachet water and bottled water supply.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
