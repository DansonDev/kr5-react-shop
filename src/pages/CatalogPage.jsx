import { useEffect, useState } from 'react';
import { Alert, Button, CircularProgress, Snackbar, Stack, Typography } from '@mui/material';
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
  const [notice, setNotice] = useState('');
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
    setNotice('Добавлен товар: ' + product.title);
  }

  if (isLoading) {
    return (
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }} role="status">
        <CircularProgress size={24} aria-label="Загрузка товаров" />
        <Typography>Загрузка товаров…</Typography>
      </Stack>
    );
  }

  if (error) {
    return (
      <Stack component="section" spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h1">Каталог товаров</Typography>
        <Alert severity="error">{error}</Alert>
        <Button variant="contained" onClick={handleRetry}>Повторить загрузку</Button>
      </Stack>
    );
  }

  return (
    <Stack component="section" spacing={2} aria-labelledby="catalog-title">
      <Typography id="catalog-title" variant="h4" component="h1">Каталог товаров</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 0.5, sm: 3 }}>
        <Typography>Найдено товаров: <strong>{visibleProducts.length}</strong></Typography>
        <Typography>Добавлено товаров: <strong>{addedCount}</strong></Typography>
      </Stack>
      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
      />
      <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
      <Snackbar
        open={Boolean(notice)}
        message={notice}
        autoHideDuration={4000}
        onClose={() => setNotice('')}
      />
    </Stack>
  );
}

export default CatalogPage;
