export const CONTACT_EMAIL = "rajatmishra74150@gmail.com";
export const WHATSAPP_NUMBER = "918737004720";

export function buildWhatsAppUrl(
  message = "Hi Rajat, I visited your portfolio and would like to discuss a project or opportunity."
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
