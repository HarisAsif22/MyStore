
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import products from "../data/products";

// Get images from the existing product collection.
const getProductImage = (id) => {
  const product = products.find((item) => item.id === id);
  return product?.image || products[0]?.image || "";
};

// Homepage hero image.
const heroImage = getProductImage(23);

// Images for the four categories.
const categories = [
  { name: "Clothing", image: getProductImage(22) },
  { name: "Shoes", image: getProductImage(26) },
  { name: "Watches", image: getProductImage(30) },
  { name: "Accessories", image: getProductImage(38) },
];

function Home({ addToCart }) {
  // Show 2 products from each category.
  const featuredIds = [3, 14, 24, 26, 30, 37, 38, 44];

  const featuredProducts = products.filter((product) =>
    featuredIds.includes(product.id)
  );

  return (
    <main>
      {/* Main fashion hero section. */}
      <section className="hero hero-home">
        <div className="hero-content">
          <p className="hero-eyebrow">EVERYDAY ESSENTIALS</p>

          <h1>Everyday Style, Made Simple</h1>

          <p className="hero-description">
            Discover clothing, shoes, watches and accessories
            for your everyday look.
          </p>

          <Link to="/products" className="hero-button">
            Explore Collection
          </Link>
        </div>

        <div className="hero-image">
          <img
            src={heroImage}
            alt="Men's fashion collection"
          />
        </div>
      </section>

      {/* Category cards using existing product images. */}
      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="home-category-grid">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${category.name}`}
              className="category-card"
            >
              <div className="category-card-image">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />
              </div>

              <div className="category-card-content">
                <h3>{category.name}</h3>
                <span>Explore Collection</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Keep the existing eight featured products. */}
      <section className="featured-products">
        <h2>Featured Products</h2>

        <div className="product-list">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
