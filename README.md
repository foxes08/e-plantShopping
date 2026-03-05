# Paradise Nursery 🌿

An online plant shop shopping cart application built with React, Redux Toolkit, and Vite.

## Features

- **Landing page** with a call-to-action button linking to the product listing
- **Navigation bar** with links to Home, Plants, and Cart pages
- **Product listing** with 4 categories (Aromatic, Medicinal, Air Purifying, Succulents & Cacti)
- **Plant cards** with image, name, description, price, and Add to Cart button
- **Cart page** with per-item quantity controls, subtotal, and order summary
- **Live cart badge** on the navbar icon that updates in real-time
- **Continue Shopping** and **Checkout** buttons on the cart page

## Tech Stack

- [React 18](https://reactjs.org/) — UI library
- [Redux Toolkit](https://redux-toolkit.js.org/) — state management
- [React Router DOM v6](https://reactrouter.com/) — client-side routing
- [Vite](https://vitejs.dev/) — build tool

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173/e-plantShopping/](http://localhost:5173/e-plantShopping/) in your browser.

## Build

```bash
npm run build
```

## Deploy

Pushes to `main` automatically deploy to GitHub Pages via GitHub Actions.

## Project Structure

```
src/
├── AboutUs.jsx       Landing page
├── App.jsx           Navbar layout shell + routing outlet
├── App.css           All styles
├── CartItem.jsx      Shopping cart page
├── CartSlice.jsx     Redux slice (addItem, removeItem, updateQuantity)
├── ProductList.jsx   Product listing with category sections
├── store.js          Redux store configuration
├── main.jsx          App entry point with Provider + Router
└── index.css         Reset & base styles
```
