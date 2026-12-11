import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Container } from '@mui/material';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import CartPage from './pages/CartPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

const cartKey = 'kr5-react-shop-cart';
const emptyCart = { items: [], promoCode: '' };

function readCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(cartKey));
    if (!Array.isArray(savedCart?.items)) {
      return emptyCart;
    }

    const items = savedCart.items.filter((item) =>
      Number.isSafeInteger(item?.id) &&
      typeof item.title === 'string' &&
      Number.isFinite(item.price) &&
      item.price >= 0 &&
      Number.isSafeInteger(item.quantity) &&
      item.quantity > 0
    );

    return { items, promoCode: items.length && savedCart.promoCode === 'SHOP10' ? 'SHOP10' : '' };
  } catch {
    return emptyCart;
  }
}

function App() {
  const [cart, setCart] = useState(readCart);
  const addedCount = cart.items.reduce((count, item) => count + item.quantity, 0);

  useEffect(() => {
    try {
      if (cart.items.length > 0) {
        localStorage.setItem(cartKey, JSON.stringify(cart));
      } else {
        localStorage.removeItem(cartKey);
      }
    } catch {
      console.warn('Не удалось сохранить корзину.');
    }
  }, [cart]);

  function addProduct(product) {
    if (!product.isAvailable) {
      return;
    }

    setCart((previousCart) => {
      const existingItem = previousCart.items.find((item) => item.id === product.id);
      if (existingItem) {
        const items = previousCart.items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
        return { ...previousCart, items };
      }

      const { id, title, price } = product;
      const items = [...previousCart.items, { id, title, price, quantity: 1 }];
      return { ...previousCart, items };
    });
  }

  function removeProduct(id) {
    setCart((previousCart) => {
      const items = previousCart.items.filter((item) => item.id !== id);
      return items.length > 0 ? { ...previousCart, items } : emptyCart;
    });
  }

  function applyPromoCode(code) {
    setCart((previousCart) => ({ ...previousCart, promoCode: code }));
  }

  return (
    <>
      <Header addedCount={addedCount} />
      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage addedCount={addedCount} onAddToCart={addProduct} />} />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/cart" element={<CartPage cart={cart} onRemoveProduct={removeProduct} onApplyPromoCode={applyPromoCode} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
