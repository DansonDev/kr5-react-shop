import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';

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
    return <p role="status">Загрузка товара…</p>;
  }

  if (error) {
    return (
      <section>
        <h1>Карточка товара</h1>
        <p role="alert">{error}</p>
        <p>
          <button type="button" className="product-card__button" onClick={handleRetry}>
            Повторить загрузку
          </button>
        </p>
        <Link to="/catalog">Вернуться в каталог</Link>
      </section>
    );
  }

  if (!product) {
    return (
      <section>
        <h1>Товар не найден</h1>
        <Link to="/catalog">Вернуться в каталог</Link>
      </section>
    );
  }

  return (
    <section className="product-details">
      <h1>{product.title}</h1>
      {product.image && (
        <img src={import.meta.env.BASE_URL + product.image} alt={product.title} />
      )}
      <p>{product.description}</p>
      <p><strong>{product.price.toLocaleString('ru-RU')} руб.</strong></p>
      <p>Рейтинг: {product.rating}</p>
      <p className={product.isAvailable ? 'in-stock' : 'out-of-stock'}>
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>
      <Link to="/catalog">Вернуться в каталог</Link>
    </section>
  );
}

function ProductPage() {
  const { productId } = useParams();
  return <ProductDetails key={productId} productId={productId} />;
}

export default ProductPage;
