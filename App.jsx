
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Products from "./components/Products";
import Categories from "./components/Categories";
import Cart from "./components/Cart";
import ProductDetails from "./components/ProductDetails";
import Checkout from "./components/Checkout";
import OrderConfirmation from "./components/OrderConfirmation";

import "./App.css";

function App() {
  // Stores all products added to the cart.
  const [cart, setCart] = useState([]);

  // Stores the search text from the Navbar.
  const [search, setSearch] = useState("");

  // Gives each product-size combination its own cart identity.
  const getCartItemId = (product) =>
    product.cartItemId ??
    `${product.id}-${product.selectedSize ?? "default"}`;

  // Counts the total quantity of items in the cart.
  const cartCount = cart.reduce(
    (total, product) => total + (product.quantity || 1),
    0
  );

  // Adds a product only when its required size is selected.
  const addToCart = (product, quantity = 1) => {
    if (!product) return false;

    // Block clothing and shoes if the selected size is missing or invalid.
    if (
      Array.isArray(product.sizeOptions) &&
      product.sizeOptions.length > 0 &&
      !product.sizeOptions.some(
        (size) => String(size) === String(product.selectedSize)
      )
    ) {
      return false;
    }

    const quantityToAdd = Math.max(
      1,
      Math.floor(Number(quantity) || 1)
    );

    const cartItemId = getCartItemId(product);

    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => getCartItemId(item) === cartItemId
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          getCartItemId(item) === cartItemId
            ? {
                ...item,
                quantity: (item.quantity || 1) + quantityToAdd,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          cartItemId,
          quantity: quantityToAdd,
        },
      ];
    });

    return true;
  };

  // Clears the cart after an order is successfully placed.
  const clearCart = () => {
    setCart([]);
  };

  // Removes one specific product-size combination.
  const removeFromCart = (cartItemId) => {
    setCart((currentCart) =>
      currentCart.filter(
        (product) => getCartItemId(product) !== cartItemId
      )
    );
  };

  // Changes the quantity of one specific cart item.
  const updateQuantity = (cartItemId, change) => {
    setCart((currentCart) =>
      currentCart
        .map((product) => {
          if (getCartItemId(product) === cartItemId) {
            const newQuantity = (product.quantity || 1) + change;

            // Remove the product when quantity reaches 0.
            if (newQuantity <= 0) {
              return null;
            }

            return {
              ...product,
              quantity: newQuantity,
            };
          }

          return product;
        })
        .filter(Boolean)
    );
  };

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
      />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />

        <Route
          path="/products"
          element={<Products addToCart={addToCart} search={search} />}
        />

        <Route path="/categories" element={<Categories />} />

        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          }
        />

        <Route
          path="/checkout"
          element={<Checkout cart={cart} clearCart={clearCart} />}
        />

        <Route path="/order-confirmation" element={<OrderConfirmation />} />
      </Routes>
    </>
  );
}

export default App;
