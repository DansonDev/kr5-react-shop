import ProductCard from './ProductCard.jsx';

function ProductList({ products }) {
  if (products.length === 0) {
    return <p>Товары не найдены.</p>;
  }

  return (
    <section aria-labelledby="products-title">
      <h2 id="products-title">Каталог товаров</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
