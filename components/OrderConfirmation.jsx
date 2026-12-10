import { Link } from "react-router-dom";

function OrderConfirmation() {
  return (
    <main className="order-confirmation">
      <div className="confirmation-container">
        <div className="confirmation-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p className="confirmation-message">Thank you for your order. Your order has been placed successfully.</p>
        <p className="confirmation-note">We will contact you soon with your order details.</p>
        <Link to="/products" className="continue-shopping-button">Continue Shopping</Link>
      </div>
    </main>
  );
}

export default OrderConfirmation;
