import Product from "./Product";

function ProductList({ products, onToggleStock }) {
  if (products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div>
      {products.map((item) => (
        <Product
          key={item.id}
          product={item}
          onToggleStock={onToggleStock}
        />
      ))}
    </div>
  );
}

export default ProductList;