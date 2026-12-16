import { Link } from "react-router-dom";
import { ArrowRight, Heart, Truck, MessageCircle, Sparkles } from "lucide-react";
import { products, categories } from "../data/products.js";
import ProductGrid from "../components/ProductGrid.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
const categoryCopy = [
  { name: "Sarees", path: "/category/sarees", note: "Grace in every drape", visual: "category-saree" },
  { name: "Kurta Sets", path: "/category/kurta-sets", note: "Comfort with elegance", visual: "category-kurta" },
  { name: "Co-ord Sets", path: "/category/co-ord-sets", note: "A look, beautifully paired", visual: "category-coord" },
  { name: "Bags & Accessories", path: "/category/bags", note: "The finishing touch", visual: "category-bags" }
];
export default function Home() {
  return <>
    <main>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow">A BOUTIQUE FOR EVERY YOU</span><h1>Elegance Begins<br/><em>With You.</em></h1><p>Discover beautiful fashion and accessories that express your individuality.</p><div className="hero-actions"><Link className="button button-primary" to="/shop">Explore Collection <ArrowRight size={17}/></Link><span className="hero-slogan">YOUR STYLE YOUR STORY</span></div></div>
        <div className="hero-art"><div className="hero-art-inner"><span>ARVIA</span><i>YOUR STYLE<br/>YOUR STORY</i><small>FASHION · EXPRESSION · ELEGANCE</small></div><div className="hero-stamp">EST. 2026</div></div>
      </section>
      <section className="section category-section"><SectionTitle eyebrow="FIND YOUR FAVOURITE" title="Shop by Category" text="Explore a collection made to complement your style."/><div className="category-grid">{categoryCopy.map((c, i) => <Link className={`category-tile ${c.visual}`} to={c.path} key={c.name}><span className="category-number">0{i+1}</span><div><h3>{c.name}</h3><p>{c.note}</p><span className="category-link">Explore <ArrowRight size={15}/></span></div></Link>)}</div></section>
      <section className="section featured-section"><SectionTitle eyebrow="CURATED FOR YOU" title="A Few Favourites" text="Take a look at pieces from our current collection."/><ProductGrid items={products.slice(0, 4)}/><div className="center-cta"><Link to="/shop" className="button button-outline">View All 14 Products <ArrowRight size={17}/></Link></div></section>
      <section className="brand-band"><div><span className="eyebrow">THE ARVIA PROMISE</span><h2>Style should feel<br/><em>like you.</em></h2><p>We bring together clothing and accessories for girls and women of different age groups, with a focus on individual expression, ease and everyday elegance.</p><Link to="/about" className="text-link">Get to know us <ArrowRight size={16}/></Link></div><div className="promise-list"><div><Heart/><span><b>Thoughtful selection</b><small>Fashion and accessories chosen for your style.</small></span></div><div><Truck/><span><b>Convenient delivery</b><small>Home delivery with supplier-direct fulfilment.</small></span></div><div><MessageCircle/><span><b>Personal assistance</b><small>Connect with us directly for product enquiries.</small></span></div><div><Sparkles/><span><b>Your style, your story</b><small>Discover looks that express your individuality.</small></span></div></div></section>
      <section className="support-strip"><div><span className="eyebrow">NEED A LITTLE HELP?</span><h2>Let’s find something<br/><em>you’ll love.</em></h2><p>For product details, availability, bulk orders or suggestions, reach out to us on WhatsApp.</p></div><WhatsAppButton>Chat with ARVIA</WhatsAppButton></section>
    </main>
  </>;
}