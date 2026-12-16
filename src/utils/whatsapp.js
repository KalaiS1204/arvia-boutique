export const WHATSAPP_NUMBER = "916383380594";
export function productWhatsAppUrl(product) {
  const message = `Hello ARVIA BOUTIQUE! I am interested in the following product:\n\nProduct: ${product.name}\nPrice: ₹${product.price.toLocaleString("en-IN")}\n\nPlease share more details and availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
export function generalWhatsAppUrl() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello ARVIA BOUTIQUE! I would like to know more about your collection.")}`;
}