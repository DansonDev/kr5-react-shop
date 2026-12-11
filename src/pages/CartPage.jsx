import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <section>
      <h1>Корзина</h1>
      <p>Это заготовка страницы корзины. Количество добавлений пока видно в каталоге.</p>
      <Link to="/catalog">Перейти в каталог</Link>
    </section>
  );
}

export default CartPage;
