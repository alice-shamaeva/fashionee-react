# Fashionee — React E-commerce

Fashionee is a responsive e-commerce frontend application built with React and Vite as part of a frontend development course.

The project was originally developed using HTML and CSS and later migrated to React, with a component-based architecture, dynamic product data, and interactive shopping functionality.

## Features

### Product Catalog

- Dynamic product rendering from JSON data.
- Product search with a 500 ms debounce.
- Filtering by category, price range, and color.
- Filter options generated from product data.
- Sorting by relevance, price, and product name.
- Product pagination.
- Sale and new arrival badges.

### Favorites

- Adding and removing products from favorites.
- Dynamic favorites counter.
- Persistent favorites using localStorage.

### Shopping Cart

- Adding and removing products.
- Increasing and decreasing product quantities.
- Dynamic shopping cart counter.
- Automatic order price calculation.
- Promo code support with a 10% discount.
- Delivery cost calculation.
- Persistent shopping cart using localStorage.
- Simulated checkout with order data output to the browser console.

### User Interface

- Responsive layout for desktop, tablet, and mobile devices.
- Reusable React components.
- State-based navigation between Shop and Cart pages.

## Tech Stack

- React
- JavaScript (ES6+)
- HTML5 / JSX
- CSS3
- Vite
- ESLint
- Git & GitHub

## React Concepts Used

- Functional components
- Props and callback functions
- useState
- useEffect
- useContext
- Context API
- Controlled form elements
- Conditional rendering
- Derived state
- Immutable state updates
- Lazy state initialization

## Getting Started

Clone the repository:

    git clone https://github.com/alice-shamaeva/fashionee-react.git

Navigate to the project directory:

    cd fashionee-react

Install dependencies:

    npm install

Start the development server:

    npm run dev

To create a production build:

    npm run build

## Promo Codes

The following promo codes provide a 10% discount on the order subtotal:

- `ilovereact`
- `carcharodonastra`

## Project Status

The core functionality required by the course assignment has been implemented.

Further improvements are planned:

- Input validation and error handling.
- Accessibility improvements.
- Code refactoring and architecture improvements.
- Automated testing.
- Image loading optimization.

## Notes

This is an educational frontend project. Product data is stored locally in JSON format. The application does not include a backend, real payment processing, or actual order submission.
