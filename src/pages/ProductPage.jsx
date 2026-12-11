import { useEffect, useState } from 'react';
import { Alert, Box, Button, Chip, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';
import { categoryNames } from '../utils/productUtils.js';

function ProductDetails({ productId }) {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        const loadedProduct = await getProductById(productId, { signal: controller.signal });

        if (!controller.signal.aborted) {
          setProduct(loadedProduct);
          setIsLoading(false);
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError('Не удалось загрузить товар.');
          setIsLoading(false);
        }
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [productId, reloadKey]);

  function handleRetry() {
    setError('');
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  }

  if (isLoading) {
    return (
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }} role="status">
        <CircularProgress size={24} aria-label="Загрузка товара" />
        <Typography>Загрузка товара…</Typography>
      </Stack>
    );
  }

  if (error) {
    return (
      <Stack component="section" spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h1">Карточка товара</Typography>
        <Alert severity="error">{error}</Alert>
        <Button variant="contained" onClick={handleRetry}>Повторить загрузку</Button>
        <Button component={Link} to="/catalog">Вернуться в каталог</Button>
      </Stack>
    );
  }

  if (!product) {
    return (
      <Stack component="section" spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h1">Товар не найден</Typography>
        <Alert severity="warning">Проверьте адрес товара или вернитесь в каталог.</Alert>
        <Button component={Link} to="/catalog" variant="outlined">Вернуться в каталог</Button>
      </Stack>
    );
  }

  return (
    <Paper component="section" variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
        {product.image && (
          <Box
            component="img"
            src={import.meta.env.BASE_URL + product.image}
            alt={product.title}
            sx={{ width: '100%', maxHeight: 360, objectFit: 'contain', bgcolor: '#f1f3f5', borderRadius: 1 }}
          />
        )}
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="h4" component="h1">{product.title}</Typography>
          <Typography>{product.description}</Typography>
          <Typography variant="h6" component="p" color="primary">{product.price.toLocaleString('ru-RU')} руб.</Typography>
          <Typography>Категория: {categoryNames[product.category]}</Typography>
          <Typography>Рейтинг: {product.rating}</Typography>
          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
          />
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Button component={Link} to={'/order?topic=' + encodeURIComponent(product.title)} variant="contained">
              Оставить заявку
            </Button>
            <Button component={Link} to="/catalog" variant="outlined">Вернуться в каталог</Button>
          </Stack>
        </Stack>
      </Box>
    </Paper>
  );
}

function ProductPage() {
  const { productId } = useParams();
  return <ProductDetails key={productId} productId={productId} />;
}

export default ProductPage;
