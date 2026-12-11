import { useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import { products } from '../data/products.js';
import { getPreparedProducts } from '../utils/productUtils.js';

function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(0);
  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType);

  function handleAddToCart(product) {
    setAddedCount((count) => count + 1);
    console.info('Добавлен товар:', product.title);
  }

  return (
    <section aria-labelledby="catalog-title">
      <h2 id="catalog-title">Каталог товаров</h2>
      <p>Найдено товаров: <strong>{visibleProducts.length}</strong></p>
      <p>Добавлено товаров: <strong>{addedCount}</strong></p>
      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
      />
      <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
    </section>
  );
}

export default CatalogPage;
