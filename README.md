# Basic-Ecommerce-TS
# Shopping Cart Application

## Overview

This is a simple, client-side shopping cart web application built with vanilla HTML, CSS, and JavaScript. It allows users to browse a predefined list of products, add them to a cart, remove items, view the cart summary with total price, and perform basic actions like checkout or clearing the cart. The cart state is persisted using the browser's LocalStorage, so items remain even after page refresh.

The app features a dark-themed UI with hover effects and responsive design elements, styled using Tailwind CSS (loaded via CDN) and custom CSS.

## Features

- **Product Catalog**: Displays a list of available products with names and prices.
- **Add to Cart**: Click the "Add To Cart" button on any product to add it to the cart (supports adding multiples of the same product).
- **Remove from Cart**: Click the "Remove" button next to a product in the catalog to remove all instances of that product from the cart.
- **Cart View**: Shows cart items, total price, and hides the empty message when items are present.
- **Checkout**: Clears the cart and shows a success alert (simulated; no real payment processing).
- **Clear All**: Empties the entire cart.
- **Persistence**: Cart data is saved to LocalStorage and restored on page load.
- **UI/UX**: Hover animations, rounded buttons, and a centered layout for better usability.

**Note**: The cart does not track quantities explicitly; duplicate items are listed separately. Removal from the product list removes all copies of that product from the cart.

## Demo Products

The app comes pre-loaded with three sample products:
- Product 1: $29.79
- Product 2: $10.57
- Product 3: $18.56

You can easily extend the `products` array in `script.js` to add more.

## Technologies Used

- **HTML5**: Structure and semantics.
- **CSS3**: Custom styles for layout, animations, and dark theme.
- **Tailwind CSS**: Utility classes for responsive design (loaded via CDN from jsDelivr).
- **Vanilla JavaScript (ES6+)**: All logic, including DOM manipulation, event handling, and LocalStorage integration.
- **LocalStorage**: For persisting cart data in the browser.

No backend or external dependencies beyond the Tailwind CDN are required.

## Setup and Running

1. **Clone or Download**:
   - Create a new directory for the project (e.g., `shopping-cart`).
   - Save the provided HTML code as `index.html` in the root directory.

2. **JavaScript File**:
   - Save the provided JavaScript code as `script.js` in the same directory as `index.html`.

3. **Run the App**:
   - Open `index.html` in any modern web browser (e.g., Chrome, Firefox, Edge).
   - No server is needed; it runs entirely in the browser.

4. **Testing**:
   - Add products to the cart and refresh the page to verify persistence.
   - Use the browser's Developer Tools (F12) > Application tab > LocalStorage to inspect saved cart data.

## File Structure

```
shopping-cart/
├── index.html      # Main HTML file with embedded CSS and structure
└── script.js       # JavaScript logic for cart functionality
```

## Customization

- **Add More Products**: Edit the `products` array in `script.js` (e.g., add `{ name: "New Product", id: 4, price: 15.00 }`).
- **Styling**: Modify the `<style>` block in `index.html` or replace Tailwind classes.
- **Enhancements**:
  - Add quantity controls in the cart.
  - Implement real checkout (e.g., integrate with Stripe API).
  - Fetch products from a JSON file or API for dynamic loading.
  - Add image support for products.

## Limitations

- No server-side processing; everything is client-side.
- Cart removal from the product list affects all instances (no per-item removal in cart view).
- Simulated checkout (just clears cart and alerts).
- Products are hardcoded; no search or filtering.
- LocalStorage is browser-specific and limited to ~5-10MB.

## Contributing

Feel free to fork this repo, make improvements (e.g., add quantity management or backend integration), and submit a pull request. Issues or suggestions are welcome!

## License

This project is open-source and free to use/modify under the MIT License. No warranties provided.
