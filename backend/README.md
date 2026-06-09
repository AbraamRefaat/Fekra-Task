# Product Inventory API

RESTful API built with **Node.js, Express, Express Validator, JWT auth**, and **MongoDB (Mongoose)**.

## Features
- JWT authentication (`POST /auth/login`)
- Role-based authorization middleware (admin-only writes)
- Product CRUD with pagination (10 per page)
- Input validation with express-validator
- Passwords hashed with bcrypt
- Indexes matching the documented query patterns (see `QUERIES.md`)

## Setup
```bash
npm install
cp .env.example .env      # then edit JWT_SECRET / MONGO_URI
npm run seed              # creates admin/admin123 + user/user123 + sample products
npm run dev               # or: npm start
```
Requires a running MongoDB instance.

## Endpoints

| Method | Route            | Access | Description                         |
|--------|------------------|--------|-------------------------------------|
| POST   | `/auth/login`    | Public | Returns a JWT                       |
| GET    | `/products`      | Public | List products, `?page=1` (10/page)  |
| GET    | `/products/:id`  | Public | Single product                      |
| POST   | `/products`      | Admin  | Create product                      |
| PUT    | `/products/:id`  | Admin  | Update product                      |
| DELETE | `/products/:id`  | Admin  | Delete product                      |

### Auth header for protected routes
```
Authorization: Bearer <token>
```

## Quick test (curl)
```bash
# 1. Login as admin
TOKEN=$(curl -s -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# 2. Create a product (admin only)
curl -X POST http://localhost:5000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Monitor","category":"Electronics","price":150,"quantity":20}'

# 3. List products (public)
curl http://localhost:5000/products?page=1
```

## Validation rules
- `name` — required
- `category` — optional, string
- `price` — required, positive number
- `quantity` — required, non-negative integer

Validation failures return `422` with an `errors` array.

## Structure
```
server.js
src/
├── app.js                 # express app, routes, error handling
├── seed.js                # demo users + products
├── config/db.js
├── models/                # User, Product
├── middleware/            # auth (JWT + admin), handleValidation
├── validators/            # express-validator chains
├── controllers/           # auth, product
└── routes/                # /auth, /products
QUERIES.md                 # Challenge 2 answers
```

## Challenge 2
See **`QUERIES.md`** for the SQL/NoSQL queries and the optimization write-up (indexing, keyset pagination, caching).
