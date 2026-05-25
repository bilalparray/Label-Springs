// Central site configuration — keep WhatsApp number / contact details here.
export const SITE = {
  brand: "Label Springs",
  tagline: "Custom Branded Water Bottles",
  whatsappNumber: "+91 99999 99999",
  whatsappRaw: "919999999999",
  email: "hello@labelsprings.com",
  locationShort: "Srinagar, J&K",
  locationLong: "Srinagar, Jammu & Kashmir, India",
  minimumOrder: 100,
};

export const buildWhatsAppLink = (message) => {
  const text = encodeURIComponent(
    message ||
      "Hi Label Springs, I'd like a quote for custom branded water bottles for my business."
  );
  return `https://wa.me/${SITE.whatsappRaw}?text=${text}`;
};
