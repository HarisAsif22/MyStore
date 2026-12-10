
import { Link } from "react-router-dom";
import products from "../data/products";

// Use existing product images for each category.
const categories = [
  {
    name: "Clothing",
    image: products.find((product) => product.id === 22)?.image,
  },
  {
    name: "Shoes",
    image: products.find((product) => product.id === 26)?.image,
  },
  {
    name: "Watches",
    image: products.find((product) => product.id === 30)?.image,
  },
  {
    name: "Accessories",
    image: products.find((product) => product.id === 38)?.image,
  },
];

function Categories() {
  return (
    <main className="categories-page">
      <h1>Shop by Category</h1>
      <p>Find the right pieces for your everyday style.</p>

      <div className="categories-grid">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/products?category=${category.name}`}
            className="category-card"
          >
            <div className="category-card-image">
              <img src={category.image} alt={category.name} />
            </div>

            <div className="category-card-content">
              <h2>{category.name}</h2>
              <span>Explore Collection →</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Categories;
