import { useEffect, useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import { getProducts } from '../api/productsApi.js';
import { getPreparedProducts } from '../utils/productUtils.js';

const countKey = 'kr5-react-shop-added-count';

function readAddedCount() {
  try {
    const count = Number(localStorage.getItem(countKey));
    return Number.isSafeInteger(count) && count >= 0 ? count : 0;
  } catch {
    return 0;
  }
}

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(readAddedCount);
  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType);

  useEffect(() => {
    try {
      localStorage.setItem(countKey, String(addedCount));
    } catch {
      console.warn('Не удалось сохранить счётчик товаров.');
    }
  }, [addedCount]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const loadedProducts = await getProducts({ signal: controller.signal });

        if (!controller.signal.aborted) {
          setProducts(loadedProducts);
          setIsLoading(false);
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError('Не удалось загрузить товары.');
          setIsLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [reloadKey]);

  function handleRetry() {
    setError('');
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  }

  function handleAddToCart(product) {
    setAddedCount((count) => count + 1);
    console.info('Добавлен товар:', product.title);
  }

  if (isLoading) {
    return <p role="status">Загрузка товаров…</p>;
  }

  if (error) {
    return (
      <section>
        <h1>Каталог товаров</h1>
        <p role="alert">{error}</p>
        <button type="button" className="product-card__button" onClick={handleRetry}>
          Повторить загрузку
        </button>
      </section>
    );
  }

  return (
    <section aria-labelledby="catalog-title">
      <h1 id="catalog-title">Каталог товаров</h1>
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
