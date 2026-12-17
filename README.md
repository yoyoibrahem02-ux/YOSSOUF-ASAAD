Product Dashboard
File Organization
• src/components/Card.jsx: Reusable wrapper component rendering children inside a card layout.
• src/components/Product.jsx: Displays product details and a stock toggle button inside a Card.
• src/components/ProductList.jsx: Maps over the product list and renders Product components.
• src/App.jsx: Holds product state, category and stock filters, and stock toggle logic using useState.
• src/main.jsx: Entry point rendering App.
• index.html: Root HTML template.
Challenges Faced
• Fixed a file naming casing mismatch on ProductList.jsx and aligned component imports.
• Structured state updates and filter logic cleanly in App.jsx while passing props down to child components

