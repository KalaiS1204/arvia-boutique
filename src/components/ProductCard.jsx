
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { formatPrice } from "../data/products.js";
import WhatsAppButton from "./WhatsAppButton.jsx";

export default function ProductCard({ product }) {
  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState({});
  const navigate = useNavigate();

  const images = product.images || [];
  const current = images[index];
  const showPlaceholder = !current || broken[current];

  const openProduct = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <article
      className="product-card"
      onClick={openProduct}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProduct();
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`View ${product.name}`}
    >
      <div className="product-photo">
        {showPlaceholder ? (
          <div className="image-placeholder">
            <ImageIcon size={30} />
            <span>Product photograph</span>
            <small>Image will be added soon</small>
          </div>
        ) : (
          <img
            src={current}
            alt={product.name}
            loading="lazy"
            onError={() =>
              setBroken((v) => ({ ...v, [current]: true }))
            }
          />
        )}

        {images.length > 1 && (
          <div
            className="gallery-controls"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Previous product image"
              onClick={() =>
                setIndex((index + images.length - 1) % images.length)
              }
            >
              <ChevronLeft size={17} />
            </button>

            <span>{index + 1} / {images.length}</span>

            <button
              aria-label="Next product image"
              onClick={() =>
                setIndex((index + 1) % images.length)
              }
            >
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>

        <h3>{product.name}</h3>

        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>

          <span
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <WhatsAppButton product={product}>
              Enquire
            </WhatsAppButton>
          </span>
        </div>

        <p className="product-view-hint">View product details →</p>
      </div>
    </article>
  );
}
