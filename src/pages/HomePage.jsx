import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section>
      <h1>Учебный интернет-магазин</h1>
      <p>Техника для кухни и дома, наушники и портативные колонки.</p>
      <Link to="/catalog">Перейти в каталог</Link>
    </section>
  );
}

export default HomePage;
