import { useState } from 'react';
import { Alert, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function formatPrice(price) {
  return price.toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ' руб.';
}

function CartPage({ cart, onRemoveProduct, onApplyPromoCode }) {
  const [promoInput, setPromoInput] = useState(cart.promoCode);
  const [promoError, setPromoError] = useState('');
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = cart.promoCode === 'SHOP10' ? Math.round(subtotal * 10) / 100 : 0;
  const topic = cart.items.length === 1 ? 'Заказ: ' + cart.items[0].title : 'Заказ из корзины';

  function handlePromoSubmit(event) {
    event.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'SHOP10') {
      onApplyPromoCode(code);
      setPromoError('');
    } else {
      onApplyPromoCode('');
      setPromoError(code ? 'Промокод не найден.' : 'Введите промокод.');
    }
  }

  if (cart.items.length === 0) {
    return (
      <Stack component="section" spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h1">Корзина</Typography>
        <Alert severity="info">Корзина пуста.</Alert>
        <Button component={Link} to="/catalog" variant="outlined">Перейти в каталог</Button>
      </Stack>
    );
  }

  return (
    <Stack component="section" spacing={2} sx={{ maxWidth: 720 }}>
      <Typography variant="h4" component="h1">Корзина</Typography>
      <Stack component="ul" spacing={1} sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {cart.items.map((item) => (
          <Paper key={item.id} component="li" variant="outlined" sx={{ p: 2 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1}
              sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}
            >
              <div>
                <Typography component={Link} to={'/catalog/' + item.id} color="primary">
                  {item.title}
                </Typography>
                <Typography>{item.quantity} шт. × {formatPrice(item.price)}</Typography>
              </div>
              <Button
                variant="outlined"
                aria-label={'Удалить товар «' + item.title + '»'}
                onClick={() => onRemoveProduct(item.id)}
              >
                Удалить
              </Button>
            </Stack>
          </Paper>
        ))}
      </Stack>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Stack
            component="form"
            onSubmit={handlePromoSubmit}
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1}
            sx={{ alignItems: 'flex-start' }}
          >
            <TextField
              id="cart-promo"
              label="Промокод"
              value={promoInput}
              onChange={(event) => {
                setPromoInput(event.target.value);
                setPromoError('');
              }}
              error={Boolean(promoError)}
              helperText={promoError}
              size="small"
            />
            <Button type="submit" variant="outlined">Применить</Button>
          </Stack>
          {cart.promoCode && <Alert severity="success">Промокод SHOP10 применён.</Alert>}
          <div aria-live="polite">
            <Typography>Стоимость товаров: {formatPrice(subtotal)}</Typography>
            <Typography>Скидка: {formatPrice(discount)}</Typography>
            <Typography><strong>Итого: {formatPrice(subtotal - discount)}</strong></Typography>
          </div>
          <Button
            component={Link}
            to={'/order?topic=' + encodeURIComponent(topic)}
            variant="contained"
          >
            Перейти к заявке
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
}

export default CartPage;
