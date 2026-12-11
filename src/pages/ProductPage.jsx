import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products.js';

function ProductPage() {
  const { productId } = useParams();
  const id = /^\d+$/.test(productId) ? Number(productId) : 0;
  const product = products.find((item) => item.id === id);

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

export default ProductPage;
