import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <p className="site-header__brand">React Shop</p>
        <nav className="site-nav" aria-label="Основная навигация">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/order">Заявка</NavLink>
          <NavLink to="/cart">Корзина</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
