import ProductCard from "./ProductCard.jsx";
export default function ProductGrid({ items }) {
  if (!items.length) return <div className="empty-state">No products found. Try another search or category.</div>;
  return <div className="product-grid">{items.map(product => <ProductCard key={product.id} product={product}/>)}</div>;
}