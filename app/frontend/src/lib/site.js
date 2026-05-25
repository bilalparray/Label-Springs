// Central site configuration — keep WhatsApp number / contact details here.
export const SITE = {
  brand: "Label Springs",
  tagline: "Custom Branded Water Bottles",
  whatsappNumber: "+91 9682318133",
  whatsappRaw: "919682318133",
  email: "hello@labelsprings.com",
  locationShort: "Srinagar, J&K",
  locationLong: "Srinagar, Jammu & Kashmir, India",
  minimumOrder: 100,
};

export const buildWhatsAppLink = (message) => {
  const text = encodeURIComponent(
    message ||
      "Hi Label Springs, I'd like a quote for custom branded water bottles for my business.",
  );
  return `https://wa.me/${SITE.whatsappRaw}?text=${text}`;
};
