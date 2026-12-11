function ProductCard({ product, onAddToCart }) {
  const price = product.price.toLocaleString('ru-RU');

  return (
    <article className="product-card">
      {product.image && (
        <img
          className="product-card__image"
          src={import.meta.env.BASE_URL + product.image}
          alt={product.title}
        />
      )}
      <div className="product-card__body">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <p className="product-card__price">{price} руб.</p>
        <p>Рейтинг: {product.rating}</p>
        <p className={product.isAvailable ? 'in-stock' : 'out-of-stock'}>
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>
        <button
          type="button"
          className="product-card__button"
          disabled={!product.isAvailable}
          onClick={() => onAddToCart(product)}
        >
          {product.isAvailable ? 'Добавить' : 'Недоступно'}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
