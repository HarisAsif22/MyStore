
import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Checkout({ cart, clearCart }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Prevent checkout when the cart is empty.
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const total = cart.reduce(
    (sum, product) => sum + product.price * (product.quantity || 1),
    0
  );

  // Submit the order to the backend.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const orderData = {
        customer: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          address: address.trim(),
        },
        items: cart.map((product) => ({
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: product.quantity || 1,
          selectedSize: product.selectedSize || null,
        })),
      };

      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to place your order.");
      }

      // Clear cart only after successful order creation.
      clearCart();

      navigate("/order-confirmation");
    } catch (err) {
      console.error("Order submission error:", err);

      setError(
        err.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <Link to="/cart" className="back-to-cart">
          ← Back to Cart
        </Link>

        <div className="checkout-header">
          <h1>Checkout</h1>
          <p>Complete your information to place your order.</p>
        </div>

        <div className="checkout-layout">
          <section className="checkout-form-section">
            <h2>Delivery Information</h2>

            <form className="checkout-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Delivery Address</label>
                <textarea
                  placeholder="Enter your complete delivery address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              {error && (
                <p role="alert" style={{ color: "red" }}>
                  {error}
                </p>
              )}

              <button
                className="place-order-button"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Placing Order..." : "Place Order"}
              </button>
            </form>
          </section>

          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="summary-products">
              {cart.map((product) => (
                <div
                  className="checkout-order-item"
                  key={
                    product.cartItemId ??
                    `${product.id}-${product.selectedSize ?? "default"}`
                  }
                >
                  <div>
                    <strong>{product.name}</strong>

                    {product.selectedSize && (
                      <span>Size: {product.selectedSize}</span>
                    )}

                    <span>Quantity: {product.quantity || 1}</span>
                  </div>

                  <strong>
                    ${product.price * (product.quantity || 1)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-total">
              <span>Total</span>
              <strong>${total}</strong>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
