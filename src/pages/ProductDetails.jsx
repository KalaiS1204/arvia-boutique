
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  Minus,
  Plus
} from "lucide-react";

import {
  products,
  formatPrice
} from "../data/products.js";

import ProductGrid from "../components/ProductGrid.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <main className="page-shell">
        <h2>Product not found</h2>
        <Link to="/shop">Return to Shop</Link>
      </main>
    );
  }

  const images = product.images || [];
  const currentImage = images[selectedImage];

  const previousImage = () => {
    setSelectedImage(
      (selectedImage + images.length - 1) % images.length
    );
  };

  const nextImage = () => {
    setSelectedImage(
      (selectedImage + 1) % images.length
    );
  };

  const relatedProducts = products.filter(
    (item) =>
      item.category === product.category &&
      item.id !== product.id
  );

  return (
    <main className="page-shell product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.category}</span>
      </div>

      <section className="product-detail-layout">
        <div className="detail-gallery">
          <div className="detail-main-image">
            {currentImage ? (
              <img
                src={currentImage}
                alt={product.name}
                onClick={() => setZoomOpen(true)}
              />
            ) : (
              <div className="image-placeholder">
                Product image unavailable
              </div>
            )}

            {images.length > 1 && (
              <>
                <button
                  className="detail-image-arrow previous"
                  onClick={previousImage}
                  aria-label="Previous image"
                >
                  <ChevronLeft />
                </button>

                <button
                  className="detail-image-arrow next"
                  onClick={nextImage}
                  aria-label="Next image"
                >
                  <ChevronRight />
                </button>
              </>
            )}

            <button
              className="detail-zoom-button"
              onClick={() => setZoomOpen(true)}
              aria-label="Zoom product image"
            >
              <ZoomIn size={19} />
            </button>
          </div>

          {images.length > 1 && (
            <div className="detail-thumbnails">
              {images.map((image, index) => (
                <button
                  key={image}
                  className={
                    selectedImage === index ? "selected" : ""
                  }
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View image ${index + 1}`}
                >
                  <img src={image} alt={`${product.name} view ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-product-info">
          <span className="product-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <div className="detail-price">
            {formatPrice(product.price)}
          </div>

          <p className="detail-description">
            {product.note ||
              `Explore this ${product.category.toLowerCase()} piece from ARVIA BOUTIQUE. Contact us for product details and availability.`}
          </p>

          <div className="detail-divider" />

          <div className="quantity-section">
            <span>Quantity</span>

            <div className="quantity-control">
              <button
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((q) => q + 1)
                }
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="detail-enquiry">
            <WhatsAppButton product={product}>
              Enquire on WhatsApp
            </WhatsAppButton>
          </div>

          <p className="detail-support">
            <span>✦</span> Need help? Contact our customer support
            between 9 AM and 9 PM.
          </p>

          <div className="detail-divider" />

          <div className="detail-extra">
            <p><strong>Collection:</strong> {product.category}</p>
            <p><strong>Product ID:</strong> ARVIA-{product.id}</p>
            <p><strong>Available images:</strong> {images.length}</p>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="related-products">
          <div className="related-heading">
            <span>YOU MAY ALSO LIKE</span>
            <h2>Explore Similar Pieces</h2>
          </div>

          <ProductGrid items={relatedProducts.slice(0, 4)} />
        </section>
      )}

      {zoomOpen && currentImage && (
        <div
          className="product-zoom-overlay"
          onClick={() => setZoomOpen(false)}
        >
          <button
            className="zoom-close"
            onClick={() => setZoomOpen(false)}
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          {images.length > 1 && (
            <button
              className="zoom-arrow zoom-left"
              onClick={(e) => {
                e.stopPropagation();
                previousImage();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>
          )}

          <img
            src={currentImage}
            alt={product.name}
            onClick={(e) => e.stopPropagation()}
          />

          {images.length > 1 && (
            <button
              className="zoom-arrow zoom-right"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          )}
        </div>
      )}
    </main>
  );
}
