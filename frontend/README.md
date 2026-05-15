# GreenCart Frontend

React frontend for the GreenCart grocery e-commerce app.

## Features

- Customer login and signup modal
- Product browsing by category and search
- Product details with related items
- Shopping cart and checkout flow
- Address management for orders
- Order history for customers
- Seller dashboard for adding products, viewing products, and checking orders

## Tech Stack

- React 19
- Vite
- React Router DOM
- TailwindCSS 4
- Axios
- react-hot-toast

## Folder Structure

```text
src/
├── components/
├── context/
├── pages/
├── assets/
├── App.jsx
├── main.jsx
└── index.css
```

## Environment Variables

Create a `.env` file in `frontend/`:

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_CURRENCY=₹
```

## Installation

```bash
cd frontend
npm install
cp .env.example .env
```

## Run Locally

```bash
npm run dev
```

The app runs on `http://localhost:5173` by default.

## Build and Deployment

```bash
npm run build
npm run preview
npm run lint
```

Deploy the generated `dist/` folder to your hosting provider.

## API / Base URL

The frontend sends API requests to the backend base URL in `VITE_BACKEND_URL`.
By default, the backend is expected at `http://localhost:4000`, and the app calls routes under `/api/...`.

## Future Improvements

- Product reviews and ratings
- Wishlist support
- Search pagination
- Order cancellation flow
- Email notifications

## License

Part of the GreenCart project. Use according to the repository's project policies.
