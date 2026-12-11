import { Alert, Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <Stack component="section" spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography variant="h4" component="h1">Корзина</Typography>
      <Alert severity="info">Количество добавлений пока видно в каталоге.</Alert>
      <Button component={Link} to="/catalog" variant="outlined">Перейти в каталог</Button>
    </Stack>
  );
}

export default CartPage;
