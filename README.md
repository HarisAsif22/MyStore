# MyStore

A responsive fashion and accessories storefront built with React and Vite, with an Express and MongoDB backend for order handling.

## Features

- Browse clothing, shoes, watches and accessories
- Search, category filtering and product sorting
- Product detail pages with size and quantity selection
- Shopping cart with quantity updates
- Checkout form with server-side order submission
- Express API for product catalogue and order creation
- MongoDB persistence for customer orders
- Server-side product, size, quantity and price validation
- Responsive layouts for desktop and mobile

## Built with

### Frontend
- React
- React Router
- Vite
- CSS

### Backend
- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

## Run locally

Use two separate terminals.

### 1. Install frontend dependencies

Open a terminal in the main project folder (the folder containing the frontend `package.json`):

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Vite will show the local frontend address, usually `http://localhost:5173`.

### 2. Configure and start the backend

Open a second terminal in the same main project folder.

Install backend dependencies:

```bash
cd server
npm install
```

Create a local environment file by copying `server/.env.example` to `server/.env` (the `.env` file must stay private and must not be uploaded to GitHub).

Set:
- `PORT=5000`
- `MONGO_URI` to your MongoDB Atlas connection string.

In MongoDB Atlas, add your current public IP address to the project's IP Access List and ensure the database user has the required database permissions.

Start the backend:

```bash
npm run dev
```

The backend starts on `http://localhost:5000` after it connects to MongoDB.

### 3. Test the backend

Open these URLs in a browser while the backend terminal is running:

- `http://localhost:5000/api/health` — backend and database status
- `http://localhost:5000/api/products` — backend product catalogue

To test order creation, use the MyStore website, add an item to the cart, complete checkout and submit an order. A successful response means the order has been saved in MongoDB.

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Backend and database status |
| GET | `/api/products` | Returns the backend product catalogue |
| POST | `/api/orders` | Validates and saves an order in MongoDB |

The order endpoint uses the backend product catalogue as the source of product names and prices. It does not trust prices supplied by the browser.

## Environment and security

- Keep `server/.env` private.
- Never commit MongoDB credentials.
- Use `server/.env.example` as the configuration template.
- URL-encode special characters in the MongoDB database password before placing it in the connection string.
- The MongoDB IP Access List should allow only the development machine's current public IP when developing locally.

## Project scope

This is a portfolio/demo e-commerce project. It saves test orders in MongoDB, but it does not include a real payment gateway, customer accounts, or an admin dashboard.
