import { Link } from "react-router-dom";
import { Clock3, MapPin, MessageCircle } from "lucide-react";
import Logo from "./Logo.jsx";
import { generalWhatsAppUrl } from "../utils/whatsapp.js";
export default function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div className="footer-brand"><Logo/><p>YOUR STYLE YOUR STORY</p><span>Fashion that lets your individuality shine.</span></div>
      <div><h3>Explore</h3><Link to="/shop">Shop All</Link><Link to="/category/sarees">Sarees</Link><Link to="/category/kurta-sets">Kurta Sets</Link><Link to="/category/co-ord-sets">Co-ord Sets</Link><Link to="/category/bags">Bags & Accessories</Link></div>
      <div><h3>Discover</h3><Link to="/about">About Us</Link><Link to="/contact">Contact Us</Link><a href={generalWhatsAppUrl()} target="_blank" rel="noreferrer">WhatsApp Enquiry</a></div>
      <div className="footer-contact"><h3>We’re here to help</h3><p><MapPin size={16}/> Tamil Nadu, India</p><p><Clock3 size={16}/> 9 AM – 9 PM · All 7 Days</p><p><MessageCircle size={16}/> 6383380594</p></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} ARVIA BOUTIQUE. All rights reserved.</span><span>YOUR STYLE YOUR STORY</span></div>
  </footer>;
}