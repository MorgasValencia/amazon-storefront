import ProductCard from "./ProductCard";

function ProductGrid({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="no-results">
        <p>No products found. Try a different search! 🔍</p>
      </div>
    );
  }

  return (
    <section className="product-section">
      <h2>Featured Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductGrid;
