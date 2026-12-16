
import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";
import Logo from "./Logo.jsx";

const links = [
  ["Home", "/"],
  ["Shop All", "/shop"],
  ["Sarees", "/category/sarees"],
  ["Kurta Sets", "/category/kurta-sets"],
  ["Co-ord Sets", "/category/co-ord-sets"],
  ["Bags", "/category/bags"],
  ["About Us", "/about"],
  ["Contact", "/contact"]
];

export default function Header({ onSearch, searchTerm = "" }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    setOpen(false);
    navigate("/shop");
  };

  const handleCloseSearch = () => {
    onSearch("");
    setSearchOpen(false);
  };

  return (
    <>
      <div className="announcement">
        A little elegance, for every day
        <span>✦</span>
        Customer support: 9 AM – 9 PM
      </div>

      <header className="site-header">
        <Link
          to="/"
          className="logo-link"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <nav
          className={`main-nav ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            aria-label="Search products"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setOpen(false);
            }}
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>

          <button
            className="icon-button menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {searchOpen && (
        <form className="search-strip" onSubmit={handleSearchSubmit}>
          <Search size={18} />

          <input
            autoFocus
            type="search"
            value={searchTerm}
            placeholder="Search the collection..."
            onChange={(e) => onSearch(e.target.value)}
            aria-label="Search products"
          />

          <button type="submit">Search</button>

          <button type="button" onClick={handleCloseSearch}>
            Close
          </button>
        </form>
      )}
    </>
  );
}
