import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      {/* Clicking the image opens product details. */}
      <Link
        to={`/product/${product.id}`}
        className="product-card-link"
        aria-label={`View ${product.name}`}
      >
        <div className="product-image">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </div>
      </Link>

      {/* Product name and price. */}
      <div className="product-card-info">
        <h3>{product.name}</h3>

        <p className="product-price">
          ${product.price}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;