import { useState } from "react";
import ProductList from "./components/ProductList";

const productsData = [
  { id: 1, name: "Wireless Mouse", price: 25, category: "Electronics", inStock: true },
  { id: 2, name: "Mechanical Keyboard", price: 80, category: "Electronics", inStock: false },
  { id: 3, name: "Coffee Mug", price: 12, category: "Kitchen", inStock: true },
  { id: 4, name: "Desk Lamp", price: 35, category: "Home", inStock: true },
];

function App() {
  const [products, setProducts] = useState(productsData);
  const [category, setCategory] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);

  function handleToggleStock(id) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, inStock: !item.inStock } : item
      )
    );
  }

  const visibleProducts = products.filter((item) => {
    const okCategory = category === "All" || item.category === category;
    const okStock = !inStockOnly || item.inStock;
    return okCategory && okStock;
  });

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "sans-serif" }}>
      <h1>Product Dashboard</h1>

      <div style={{ marginBottom: "12px" }}>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Kitchen">Kitchen</option>
          <option value="Home">Home</option>
        </select>

        <label style={{ marginLeft: "14px" }}>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          {" "}In Stock Only
        </label>
      </div>

      <ProductList products={visibleProducts} onToggleStock={handleToggleStock} />
    </div>
  );
}

export default App;
