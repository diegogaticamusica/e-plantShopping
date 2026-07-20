# e-plantShopping

## Paradise Nursery - Online Plant Shop

A React-based shopping cart application for an online plant nursery that offers a variety of house plants.

### Features

- **Landing Page** – A welcoming page with a description of Paradise Nursery and a button to browse plants.
- **Product Listing** – Browse plants organized by category (Aromatic Plants, Medicinal Plants) with images, descriptions, and prices.
- **Shopping Cart** – Add plants to your cart, adjust quantities, view subtotals, and proceed to checkout.
- **Dynamic Cart Badge** – The navigation bar displays the current number of items in the cart.

### Tech Stack

- **React** (with Vite)
- **Redux Toolkit** for state management
- **React Router** for navigation

### Getting Started

```bash
npm install
npm run dev
```

### Project Structure

```
src/
├── AboutUs.jsx        # Landing page component
├── App.jsx            # Main app with routing and navbar
├── App.css            # Global styles
├── CartItem.jsx       # Shopping cart page component
├── CartItem.css       # Cart page styles
├── CartSlice.jsx      # Redux slice for cart state
├── ProductList.jsx    # Product listing page component
├── ProductList.css    # Product listing styles
├── store.js           # Redux store configuration
├── main.jsx           # App entry point
└── index.css          # Base styles
```

### Deployment

This application can be deployed using GitHub Pages, Netlify, or Vercel.
