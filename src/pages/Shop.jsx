
import { useMemo, useState, useEffect } from "react";
import { Search } from "lucide-react";

import { products, categories } from "../data/products.js";
import ProductGrid from "../components/ProductGrid.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

export default function Shop({ searchTerm = "", initialCategory = "All" }) {
  const [category, setCategory] = useState(initialCategory);
  const [localSearch, setLocalSearch] = useState("");

  // Update category whenever the URL changes
  useEffect(() => {
    setCategory(initialCategory);
    setLocalSearch("");
  }, [initialCategory]);

  const q = (localSearch || searchTerm).trim().toLowerCase();

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch =
        !q || product.name.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [category, q]);

  return (
    <main className="page-shell">
      <SectionTitle
        eyebrow="THE COLLECTION"
        title={category === "All" ? "Shop All" : category}
        text="Explore the ARVIA BOUTIQUE collection."
      />

      <div className="shop-tools">
        <div className="filter-pills">
          {categories.map((c) => (
            <button
              key={c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <label className="shop-search">
          <Search size={17} />

          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Find a product..."
            aria-label="Find a product"
          />
        </label>
      </div>

      <p className="result-count">
        Showing {filtered.length} of {products.length} products
      </p>

      {filtered.length > 0 ? (
        <ProductGrid items={filtered} />
      ) : (
        <div className="no-results">
          <h3>No products found</h3>
          <p>Try another product name or choose a different category.</p>

          <button
            onClick={() => {
              setLocalSearch("");
              setCategory("All");
            }}
          >
            View all products
          </button>
        </div>
      )}
    </main>
  );
}
