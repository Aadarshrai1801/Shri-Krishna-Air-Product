import { site } from "@/data/site";

/** WhatsApp click-to-chat link with a pre-filled message. */
export function waLink(message = `Hello ${site.name}, I would like to enquire about your products/services.`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** tel: link from the display phone number. */
export function telLink(phone: string = site.phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function productEnquiry(productName: string) {
  return waLink(`Hello ${site.name}, I'm interested in "${productName}". Please share price and availability.`);
}
