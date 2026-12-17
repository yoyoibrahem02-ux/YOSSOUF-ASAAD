import Card from "./Card";

function Product({ product, onToggleStock }) {
  return (
    <Card>
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.inStock ? "In Stock" : "Out of Stock"}</p>
      <button onClick={() => onToggleStock(product.id)}>
        Toggle Stock
      </button>
    </Card>
  );
}

export default Product;