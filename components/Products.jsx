
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";
import products from "../data/products";

function Products({ addToCart, search }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromUrl || "All"
  );
  const [sortBy, setSortBy] = useState("featured");

  // Keep the selected category in sync with the URL.
  useEffect(() => {
    setSelectedCategory(categoryFromUrl || "All");
  }, [categoryFromUrl]);

  // Update the category and its URL.
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    setSearchParams((params) => {
      const newParams = new URLSearchParams(params);

      if (category === "All") {
        newParams.delete("category");
      } else {
        newParams.set("category", category);
      }

      return newParams;
    });
  };

  // Filter products by category and search text.
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes((search || "").toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Sort the filtered products.
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "low") return a.price - b.price;
    if (sortBy === "high") return b.price - a.price;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <main className="products-page">
      {/* Shop heading. */}
      <div className="products-header">
        <h1>Shop</h1>
        <p>Browse our latest products.</p>
      </div>

      {/* Category filters. */}
      <div className="category-filters" aria-label="Filter by category">
        {["All", "Clothing", "Shoes", "Watches", "Accessories"].map(
          (category) => (
            <button
              key={category}
              type="button"
              className={selectedCategory === category ? "active" : ""}
              aria-pressed={selectedCategory === category}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          )
        )}
      </div>

      {/* Simple sorting control. */}
      <div className="shop-controls">
        <div className="sort-filter">
          <label htmlFor="sort-products">Sort by</label>

          <select
            id="sort-products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Number of matching products. */}
      <p className="product-count">
        {sortedProducts.length} products
      </p>

      {/* Existing product cards remain unchanged. */}
      <div className="product-list">
        {sortedProducts.length > 0 ? (
          sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p className="no-products">No products found.</p>
        )}
      </div>
    </main>
  );
}

export default Products;
