import { Link } from "react-router-dom";

function Cart({ cart, removeFromCart, updateQuantity }) {
  // Calculate the total number of items, including quantities.
  const itemCount = cart.reduce(
    (sum, product) => sum + (product.quantity || 1),
    0
  );

  const total = cart.reduce(
    (sum, product) => sum + product.price * (product.quantity || 1),
    0
  );

  return (
    <main className="cart-page">
      <div className="cart-header">
        <h1>Your Cart</h1>
        <p>Review your items before checkout.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart to get started.</p>
          <Link to="/products" className="continue-shopping-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            {cart.map((product) => {
              const cartItemId =
                product.cartItemId ??
                `${product.id}-${product.selectedSize ?? "default"}`;

              return (
                <div className="cart-item" key={cartItemId}>
                  <Link to={`/product/${product.id}`}>
                    <img
                      className="cart-item-image"
                      src={product.image}
                      alt={product.name}
                    />
                  </Link>

                  <div className="cart-item-info">
                    <h3>{product.name}</h3>
                    <p>${product.price}</p>
                  </div>

                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(cartItemId, -1)}
                      aria-label={`Decrease ${product.name} quantity`}
                    >
                      -
                    </button>
                    <span>{product.quantity || 1}</span>
                    <button
                      onClick={() => updateQuantity(cartItemId, 1)}
                      aria-label={`Increase ${product.name} quantity`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(cartItemId)}
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </section>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Items</span>
              <span>{itemCount}</span>
            </div>

            <div className="cart-summary-total">
              <span>Total</span>
              <strong>${total}</strong>
            </div>

            <Link to="/checkout" className="checkout-button">
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
