
import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <ScrollToTop />

      <Header
        onSearch={setSearchTerm}
        searchTerm={searchTerm}
      />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/shop"
          element={<Shop key="shop-all" searchTerm={searchTerm} />}
        />

        <Route
          path="/category/sarees"
          element={
            <Shop
              key="sarees"
              searchTerm={searchTerm}
              initialCategory="Sarees"
            />
          }
        />

        <Route
          path="/category/kurta-sets"
          element={
            <Shop
              key="kurta-sets"
              searchTerm={searchTerm}
              initialCategory="Kurta Sets"
            />
          }
        />

        <Route
          path="/category/co-ord-sets"
          element={
            <Shop
              key="co-ord-sets"
              searchTerm={searchTerm}
              initialCategory="Co-ord Sets"
            />
          }
        />

        <Route
          path="/category/bags"
          element={
            <Shop
              key="bags"
              searchTerm={searchTerm}
              initialCategory="Bags & Accessories"
            />
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={
            <main className="page-shell not-found">
              <h1>Page not found</h1>
              <a href="/shop" className="button button-primary">
                Browse collection
              </a>
            </main>
          }
        />
      </Routes>

      <Footer />
      <WhatsAppButton floating />
    </>
  );
}
