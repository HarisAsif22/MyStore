const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

// Load environment variables from this server folder even when the
// command is started from the main project folder.
require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const Order = require("./models/Order");
const products = require("./data/products");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "100kb" }));

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MyStore backend is running!",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// Get the backend product catalogue
app.get("/api/products", (req, res) => {
  res.json({
    success: true,
    count: products.length,
    products,
  });
});

// Place a new order
app.post("/api/orders", async (req, res) => {
  try {
    const { customer, items } = req.body || {};

    // Validate customer information
    const requiredCustomerFields = ["name", "email", "phone", "address"];
    const hasMissingCustomerField =
      !customer ||
      typeof customer !== "object" ||
      requiredCustomerFields.some(
        (field) =>
          typeof customer[field] !== "string" ||
          customer[field].trim().length === 0
      );

    if (hasMissingCustomerField) {
      return res.status(400).json({
        success: false,
        message: "Please provide your name, email, phone and delivery address.",
      });
    }

    const name = customer.name.trim();
    const email = customer.email.trim().toLowerCase();
    const phone = customer.phone.trim();
    const address = customer.address.trim();

    if (name.length > 100 || email.length > 254 || phone.length > 40 || address.length > 500) {
      return res.status(400).json({
        success: false,
        message: "One or more customer details are too long.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Validate cart items
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Your order must contain between 1 and 50 cart items.",
      });
    }

    const orderItems = [];

    for (const item of items) {
      if (!item || typeof item !== "object") {
        return res.status(400).json({
          success: false,
          message: "One or more cart items are invalid.",
        });
      }

      const productId = Number(item.productId);
      const quantity = Number(item.quantity);

      if (
        !Number.isSafeInteger(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 99
      ) {
        return res.status(400).json({
          success: false,
          message: "A product ID or quantity is invalid.",
        });
      }

      const product = products.find((entry) => entry.id === productId);

      if (!product) {
        return res.status(400).json({
          success: false,
          message: `Product ${productId} was not found.`,
        });
      }

      let selectedSize = null;

      // Validate the selected size for clothing and shoes.
      if (product.sizeOptions.length > 0) {
        const requestedSize = String(item.selectedSize ?? "");
        const validSize = product.sizeOptions.find(
          (size) => String(size) === requestedSize
        );

        if (!validSize) {
          return res.status(400).json({
            success: false,
            message: `Please select a valid size for ${product.name}.`,
          });
        }

        selectedSize = String(validSize);
      }

      // Use trusted product data, never the price/name sent by the browser.
      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        selectedSize,
      });
    }

    const totalAmount = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      customer: {
        name,
        email,
        phone,
        address,
      },
      items: orderItems,
      totalAmount,
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      orderId: order._id,
      totalAmount: order.totalAmount,
    });
  } catch (error) {
    // Log the error without exposing database credentials.
    console.error("Order creation error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to place your order. Please try again.",
    });
  }
});

// Handle unknown API routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

// Handle invalid JSON and other request errors
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      success: false,
      message: "Request body contains invalid JSON.",
    });
  }

  console.error("Request error:", error.message);

  return res.status(500).json({
    success: false,
    message: "An unexpected server error occurred.",
  });
});

// Connect MongoDB and start the backend
async function startServer() {
  try {
    const mongoUri = process.env.MONGO_URI?.trim();

    if (!mongoUri) {
      throw new Error(
        "MONGO_URI is missing. Create server/.env using server/.env.example."
      );
    }

    if (!/^mongodb(\+srv)?:\/\//i.test(mongoUri)) {
      throw new Error(
        "MONGO_URI has an invalid format. Check the MongoDB connection string in server/.env."
      );
    }

    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`MyStore backend running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error("Backend startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
