
import { useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";

function Navbar({ search, setSearch, cartCount = 0 }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Hide the quantity badge during the purchase process.
  const hideCartCount = [
    "/cart",
    "/checkout",
    "/order-confirmation",
  ].includes(location.pathname);

  // Send searches to the Shop page.
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    navigate("/products");
  };

  // Enter opens Shop, while Escape closes search.
  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      navigate("/products");
    }

    if (e.key === "Escape") {
      setIsSearchOpen(false);
    }
  };

  // Close the menu after choosing a page.
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-left">
        {/* Opens the navigation menu. */}
        <button
          type="button"
          className="menu-button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="navigation-drawer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Search opens when its icon is clicked. */}
        {isSearchOpen ? (
          <div className="nav-search-field">
            <input
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
              value={search}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
              autoFocus
            />

            <button
              type="button"
              className="search-close-button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
            >
              ×
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="search-button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Open search"
            aria-expanded={isSearchOpen}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>
        )}
      </div>

      {/* MyStore brand logo and name. */}
      <Link to="/" className="navbar-brand" onClick={closeMenu}>
        <svg
          className="brand-logo-mark"
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r="20"
            stroke="currentColor"
            strokeWidth="1.2"
          />

          <circle
            cx="22"
            cy="22"
            r="16.5"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.55"
          />

          <path
            d="M12.5 29V15L22 23.5L31.5 15V29"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span className="navbar-brand-name">MyStore</span>
      </Link>

      {/* Shopping bag on the right. */}
      <div className="nav-actions">
        <Link
          to="/cart"
          className="cart-link"
          aria-label={hideCartCount ? "Shopping bag" : `Shopping bag, ${cartCount} items`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 8h14l1 13H4L5 8Z" />
            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
          </svg>

          {/* Hide the badge on cart and transaction pages. */}
          {cartCount > 0 && !hideCartCount && (
            <span className="cart-count">{cartCount}</span>
          )}
        </Link>
      </div>

      {/* Background behind the open menu. */}
      {isMenuOpen && (
        <>
          <button
            type="button"
            className="menu-overlay"
            onClick={closeMenu}
            aria-label="Close menu"
          />

          {/* Side navigation drawer. */}
          <aside
            id="navigation-drawer"
            className="navigation-drawer"
            aria-label="Store menu"
          >
            <div className="drawer-header">
              <h2>Menu</h2>

              <button
                type="button"
                className="drawer-close-button"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                ×
              </button>
            </div>

            <div className="drawer-links">
              <NavLink
                to="/"
                end
                className="drawer-link"
                onClick={closeMenu}
              >
                Home
              </NavLink>

              <NavLink
                to="/products"
                className="drawer-link"
                onClick={closeMenu}
              >
                Shop
              </NavLink>

              <NavLink
                to="/categories"
                className="drawer-link"
                onClick={closeMenu}
              >
                Categories
              </NavLink>

              <div className="drawer-section-title">
                Shop by Category
              </div>

              <Link
                to="/products"
                className="drawer-category-link"
                onClick={closeMenu}
              >
                View All
              </Link>

              {["Clothing", "Shoes", "Watches", "Accessories"].map(
                (category) => (
                  <Link
                    key={category}
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="drawer-category-link"
                    onClick={closeMenu}
                  >
                    {category}
                  </Link>
                )
              )}
            </div>
          </aside>
        </>
      )}
    </nav>
  );
}

export default Navbar;
