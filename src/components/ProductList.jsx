import ProductCard from './ProductCard.jsx';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p>По выбранным условиям товары не найдены.</p>;
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductList;
