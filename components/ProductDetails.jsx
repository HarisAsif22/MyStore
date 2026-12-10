
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Reset selections when opening another product.
  useEffect(() => {
    setQuantity(1);
    setSelectedSize(null);
    setSizeError(false);
  }, [id]);

  // Protect the page if the product does not exist.
  if (!product) {
    return (
      <main className="product-details-page">
        <Link to="/products" className="back-to-shop">
          ← Back to Shop
        </Link>
        <h1>Product not found</h1>
        <p>The product you're looking for does not exist.</p>
      </main>
    );
  }

  // Check size selection and add the product to the cart.
  const handleAddToCart = () => {
    if (product.sizeOptions && !selectedSize) {
      setSizeError(true);
      return;
    }

    const cartProduct = selectedSize
      ? { ...product, selectedSize }
      : product;

    addToCart(cartProduct, quantity);
  };

  // Add the product and go directly to checkout.
  const handleBuyNow = () => {
    if (product.sizeOptions && !selectedSize) {
      setSizeError(true);
      return;
    }

    const cartProduct = selectedSize
      ? { ...product, selectedSize }
      : product;

    addToCart(cartProduct, quantity);
    navigate("/checkout");
  };

  return (
    <main className="product-details-page">
      <Link to="/products" className="back-to-shop">
        ← Back to Shop
      </Link>

      <div className="product-details">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <p className="product-details-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <p className="product-details-price">
            ${product.price}
          </p>

          {/* Show the individual product description. */}
          <p className="product-details-description">
            {product.description}
          </p>

          {/* Show size options only for clothing and shoes. */}
          {product.sizeOptions && (
            <div className="product-size-selection">
              <label className="product-size-label">
                {product.sizeLabel}
              </label>

              <div
                className={`product-size-options ${
                  sizeError ? "size-error" : ""
                }`}
                aria-invalid={sizeError}
              >
                {product.sizeOptions.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`product-size-option ${
                      selectedSize === size ? "selected" : ""
                    }`}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Choose how many items to purchase. */}
          <div className="product-quantity">
            <label>Quantity</label>

            <div className="quantity-stepper">
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span className="quantity-value">{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => current + 1)
                }
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Purchase options. */}
          <div className="product-purchase-actions">
            <button
              type="button"
              className="product-details-button"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button
              type="button"
              className="buy-now-button"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
