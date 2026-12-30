# my-cart – Shopping Cart Application

A responsive e-commerce shopping cart application built using React and Tailwind CSS. This project allows users to browse products, add items to their cart, manage product quantities, and calculate the total cart amount.

## Screenshots

### Home Page
![Home Page](./screenshots/home.png)

### Products Page
![Products Page](./screenshots/products.png)

### Shopping Cart
![Shopping Cart](./screenshots/cart.png)

### Mobile Responsive View

**Home Page**

![Mobile Home View](./screenshots/mobile-view%20home.png)

**Products Page**

![Mobile Products View](./screenshots/mobile-view%20products.png)

**Shopping Cart**

![Mobile Cart View](./screenshots/mobile-view%20cart.png)

## Features

- Fetch products dynamically from Fake Store API.
- Display products in a responsive grid layout.
- Add products to the shopping cart.
- Increase and decrease product quantities.
- Automatically remove products when quantity reaches zero.
- Remove individual products from the cart.
- Calculate the cart subtotal dynamically.
- Persist shopping cart data using LocalStorage.
- Client-side navigation using React Router.
- Responsive user interface using Tailwind CSS.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript (ES6+) | Application logic |
| Tailwind CSS | Styling and responsive design |
| React Router DOM | Client-side routing |
| Fake Store API | Product data |
| LocalStorage | Cart data persistence |
| Vite | Development and build tool |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/mayukhbuilds/my-cart
```

### 2. Navigate to the project directory

```bash
cd myCart
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local development URL displayed in your terminal.

## Available Scripts

```bash
npm run dev
```
Starts the development server.

```bash
npm run lint
```
Runs ESLint to check code quality.

```bash
npm run build
```
Creates an optimized production build.

```bash
npm run preview
```
Previews the production build locally.

## API Integration

Product data is fetched from the Fake Store API.

API Endpoint:

https://fakestoreapi.com/products

## Project Structure

```text
myCart/
├── public/
├── screenshots/
│   ├── home.png
│   ├── products.png
│   ├── cart.png
│   └── mobile.png
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Layout.jsx
│   │   └── ProductCard.jsx
│   ├── context/
│   │   ├── CartContext
│   │   └── ContextProvider.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Cart.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Key Concepts Practised

- React Context API for global state management.
- React Hooks: useState, useEffect and useContext.
- JavaScript array methods: map(), filter(), find() and reduce().
- Immutable state updates.
- Fetch API and asynchronous JavaScript.
- AbortController for request cancellation.
- Browser LocalStorage for persistent state.
- React Router for navigation.
- Responsive UI development with Tailwind CSS.

## Author

**Mayukh Rajbanshi**

- GitHub: https://github.com/mayukhbuilds
- Project Repository: https://github.com/mayukhbuilds/my-cart
- Live Demo: https://my-cart-eta.vercel.app/

## Live Demo

**Live Website:** https://my-cart-eta.vercel.app/

**GitHub Repository:** https://github.com/mayukhbuilds/my-cart