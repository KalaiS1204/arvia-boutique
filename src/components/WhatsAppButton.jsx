import { MessageCircle } from "lucide-react";
import { generalWhatsAppUrl } from "../utils/whatsapp.js";
export default function WhatsAppButton({ product, floating = false, children }) {
  const href = product ? (awaitlessProductUrl(product)) : generalWhatsAppUrl();
  return <a className={floating ? "whatsapp-float" : "button button-whatsapp"} href={href} target="_blank" rel="noopener noreferrer" aria-label={product ? `Enquire about ${product.name} on WhatsApp` : "Enquire on WhatsApp"}>
    <MessageCircle size={18}/>{children || (floating ? "Chat with us" : "Enquire on WhatsApp")}
  </a>;
}
function awaitlessProductUrl(product) {
  const message = `Hello ARVIA BOUTIQUE! I am interested in the following product:\n\nProduct: ${product.name}\nPrice: ₹${product.price.toLocaleString("en-IN")}\n\nPlease share more details and availability.`;
  return `https://wa.me/916383380594?text=${encodeURIComponent(message)}`;
}