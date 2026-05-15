# GreenCart Backend API

Express and MongoDB backend for the GreenCart grocery e-commerce app.

## Features

- User registration, login, logout, and auth checks
- Seller login and seller dashboard support
- Product creation, listing, and stock updates
- Cart persistence per user
- Address saving and retrieval
- COD and Stripe order placement
- Order history for users and sellers
- Stripe webhook handling for payment confirmation

## Tech Stack

- Node.js
- Express 5
- MongoDB with Mongoose
- JWT
- bcryptjs
- Cloudinary
- Multer
- Stripe

## Folder Structure

```text
backend/
├── server.js
├── configs/
├── controller/
├── middleware/
├── models/
└── routes/
```

## Environment Variables

Create a `.env` file in `backend/`:

```env
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017
JWT_SECRET=your_jwt_secret_key_here_min_32_chars
SELLER_EMAIL=admin@greencart.com
SELLER_PASSWORD=admin123
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CLOUNDINARY_CLOUD_NAME=your_cloud_name
CLOUNDINARY_API_KEY=your_api_key
CLOUNDINARY_API_SECRET=your_api_secret
```

## Installation

```bash
cd backend
npm install
cp .env.example .env
```

## Run Locally

```bash
npm run server
```

The API runs on `http://localhost:4000`.

## Build and Deployment

```bash
npm start
```

For deployment, set production environment variables and use a valid MongoDB connection string, Stripe keys, and Cloudinary credentials.

## API / Base URL

Base URL: `http://localhost:4000`

Main routes are exposed under `/api/user`, `/api/seller`, `/api/product`, `/api/cart`, `/api/address`, and `/api/order`.

## Future Improvements

- Input validation for request payloads
- Pagination for product and order lists
- Centralized error handling middleware
- API documentation with OpenAPI
- Rate limiting for auth routes

## License

Part of the GreenCart project. Use according to the repository's project policies.
