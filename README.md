# ShopEasy — E-Commerce Web Application

A full-stack e-commerce app: product catalog, cart, checkout, JWT auth with
role-based access (Admin/User), and REST APIs backed by MongoDB.

## Tech Stack
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- **Frontend:** Vanilla HTML/CSS/JavaScript (no build step needed)
- **Database:** MongoDB (local or Atlas)

## Project Structure
```
ecommerce-app/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── models/                # User, Product, Order schemas
│   ├── middleware/authMiddleware.js  # JWT verify + admin check
│   ├── routes/                # auth, products, orders APIs
│   ├── server.js              # Express app entry point
│   ├── seed.js                # Seeds sample admin/user + products
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── index.html    # Product catalog
    ├── login.html / register.html
    ├── cart.html     # Cart + checkout
    ├── orders.html   # Customer order history
    ├── admin.html    # Admin: manage products & orders
    ├── css/style.css
    └── js/api.js     # Shared API/auth/cart helpers
```

## Setup

### 1. Prerequisites
- Node.js (v18+) installed
- MongoDB running locally, OR a free MongoDB Atlas cluster

### 2. Install dependencies
```bash
cd backend
npm install
```

### 3. Configure environment
```bash
cp .env.example .env
```
Edit `.env` and set `MONGO_URI` (local or Atlas connection string) and a
strong `JWT_SECRET`.

### 4. (Optional) Seed sample data
This creates a demo admin and user, plus 6 sample products:
```bash
npm run seed
```
- Admin login: `admin@example.com` / `admin123`
- User login: `user@example.com` / `user123`

### 5. Run the server
```bash
npm start        # production
npm run dev       # auto-restart with nodemon
```
The server starts on `http://localhost:5000` and **also serves the
frontend** — so you can just open `http://localhost:5000` in your browser
and use the whole app from one server. No separate frontend server needed.

## API Overview

| Method | Endpoint                  | Access        | Description                  |
|--------|----------------------------|---------------|-------------------------------|
| POST   | /api/auth/register          | Public        | Register new user             |
| POST   | /api/auth/login              | Public        | Login, returns JWT            |
| GET    | /api/auth/me                 | Logged in     | Get current user profile      |
| GET    | /api/products                | Public        | List/search/filter products   |
| GET    | /api/products/:id             | Public        | Get single product            |
| POST   | /api/products                | Admin         | Create product                |
| PUT    | /api/products/:id              | Admin         | Update product                |
| DELETE | /api/products/:id              | Admin         | Delete product                |
| POST   | /api/orders                   | Logged in     | Place an order (checkout)     |
| GET    | /api/orders/my                | Logged in     | Get own order history         |
| GET    | /api/orders                    | Admin         | List all orders               |
| PUT    | /api/orders/:id/status          | Admin         | Update order status           |

All protected routes require header: `Authorization: Bearer <token>`

## How Role-Based Access Works
- On registration, users default to role `user`.
- To create an admin via the API, pass `role: "admin"` and
  `adminSecret: "<value matching ADMIN_SECRET env var>"` in the register
  request body (set `ADMIN_SECRET` in `.env` if you want this route).
  Simpler for a college project: just use `npm run seed`, or manually
  update a user's `role` field to `"admin"` in MongoDB.
- `authMiddleware.js` has two middlewares: `protect` (verifies JWT) and
  `admin` (checks `req.user.role === 'admin'`), applied to
  admin-only routes.

## Notes for Your Submission
- Passwords are hashed with bcrypt before saving (never stored in plain text).
- Order placement re-validates stock and prices server-side (never trusts
  the client), and decrements stock atomically per item.
- The frontend cart is stored in `localStorage` so it persists across page
  reloads without needing a backend cart table.
- Feel free to swap the plain HTML/JS frontend for React — the API is
  completely decoupled and framework-agnostic.
