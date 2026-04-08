const defaultInquiryMessage =
  "Hi, I'm interested in your NA plots. Please share details.";
const configuredWhatsAppNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
const configuredPhoneNumber =
  process.env.NEXT_PUBLIC_CONTACT_PHONE?.replace(/[^\d+]/g, "") ?? "";

export function buildWhatsAppHref(message = defaultInquiryMessage) {
  const encodedMessage = encodeURIComponent(message);

  if (configuredWhatsAppNumber) {
    return `https://wa.me/${configuredWhatsAppNumber}?text=${encodedMessage}`;
  }

  return `https://api.whatsapp.com/send?text=${encodedMessage}`;
}

export const siteConfig = {
  callHref: configuredPhoneNumber ? `tel:${configuredPhoneNumber}` : "#contact",
  contactPhone: configuredPhoneNumber,
  hasDirectPhone: Boolean(configuredPhoneNumber),
  name: "Om Sai Landmark",
  navLinks: [
    { href: "#featured", label: "Featured Plots" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" }
  ],
  whatsappHref: buildWhatsAppHref()
};
