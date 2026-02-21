FakeStore E-Commerce App

A React-based e-commerce application built using Vite, React Query, and Redux Toolkit.  
This project retrieves products from the FakeStore API, allows users to filter by category, manage a shopping cart, and simulate a checkout experience with session persistence.



Tech Stack

- React (Vite)
- React Query (@tanstack/react-query)
- Redux Toolkit
- React Redux
- Axios
- FakeStore API


 Features

### Product Catalog
- Fetches all products from FakeStore API
- Displays:
  - Title
  - Price
  - Category
  - Description
  - Rating
  - Product Image
- Image fallback handling for 404 images using a placeholder
- "Add to Cart" button on each product

### Category Navigation
- Dynamically fetches product categories from API
- Dropdown is NOT hardcoded
- Filters products based on selected category
- Uses React Query with dynamic query keys

### Shopping Cart (Redux Toolkit)
- Add products directly from Home page
- Increase / decrease product quantity
- Remove products from cart
- Displays:
  - Product title
  - Product image
  - Quantity
  - Price
- Calculates:
  - Total number of items
  - Total price of cart
- Real-time updates

### Session Persistence
- Cart state stored in `sessionStorage`
- Cart persists across browser refresh
- Data stored as array of product objects

### Checkout Simulation
- Simulates checkout process
- Clears Redux state
- Clears sessionStorage
- Displays success message



 API Endpoints Used

- GET https://fakestoreapi.com/products
- GET https://fakestoreapi.com/products/categories
- GET https://fakestoreapi.com/products/category/{category}



Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install