import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Builds a clean, pre-filled WhatsApp click-to-chat URL targeting +923471955507.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message.trim());
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encoded}`;
}

/**
 * Formats a complete estimate request payload into a structured WhatsApp message.
 */
export function formatEstimateWhatsAppMessage(formData, uploadedFiles = []) {
  const lines = [
    `*NEW FREE ESTIMATE REQUEST — ${SITE_CONFIG.businessName}*`,
    `----------------------------------------`,
    `*Full Name:* ${formData.fullName}`,
    `*Phone:* ${formData.phone}`,
    `*Email:* ${formData.email}`,
    `*Property Address:* ${formData.address}`,
    `*Roofing Service:* ${formData.service}`,
    `*Property Type:* ${formData.propertyType}`,
    `*Preferred Contact Method:* ${formData.preferredContact}`,
    ``,
    `*Project Details:*`,
    `${formData.description}`,
  ];

  if (uploadedFiles.length > 0) {
    const fileSummary = uploadedFiles.map((f) => f.name).join(', ');
    lines.push(
      ``,
      `*Attached Photos Ready (${uploadedFiles.length}):* ${fileSummary}`,
      `_(I will attach these photos directly in this WhatsApp chat.)_`
    );
  }

  lines.push(
    `----------------------------------------`,
    `Sent via ${SITE_CONFIG.businessName} Website (Dallas, TX)`
  );

  return lines.join('\n');
}

/**
 * Formats a general contact inquiry payload into a structured WhatsApp message.
 */
export function formatContactWhatsAppMessage(formData) {
  const lines = [
    `*NEW WEBSITE INQUIRY — ${SITE_CONFIG.businessName}*`,
    `----------------------------------------`,
    `*Name:* ${formData.name}`,
    `*Phone:* ${formData.phone}`,
    `*Email:* ${formData.email}`,
    `*Subject / Service:* ${formData.subject}`,
    ``,
    `*Message:*`,
    `${formData.message}`,
    `----------------------------------------`,
    `Sent via Contact Page — Dallas, TX`,
  ];

  return lines.join('\n');
}

/**
 * Opens WhatsApp in a new tab/window cleanly and returns the generated URL.
 */
export function openWhatsAppInquiry(message) {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}
