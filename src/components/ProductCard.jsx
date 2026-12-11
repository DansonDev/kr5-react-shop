import { Button, Card, CardActions, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const categoryNames = { kitchen: 'Кухня', home: 'Дом', electronics: 'Электроника' };

function ProductCard({ product, onAddToCart }) {
  const price = product.price.toLocaleString('ru-RU');

  return (
    <Card component="article" variant="outlined" sx={{ display: 'flex', flexDirection: 'column' }}>
      {product.image && (
        <CardMedia
          component="img"
          height="160"
          image={import.meta.env.BASE_URL + product.image}
          alt={product.title}
          sx={{ objectFit: 'contain', bgcolor: '#eef2fa' }}
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>{product.title}</Typography>
        <Typography color="text.secondary">{product.description}</Typography>
        <Typography variant="h6" component="p" color="primary" sx={{ my: 1, fontWeight: 700 }}>{price} руб.</Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip label={categoryNames[product.category]} size="small" variant="outlined" />
          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />
          <Chip label={'Рейтинг ' + product.rating} size="small" color="secondary" variant="outlined" />
        </Stack>
      </CardContent>
      <CardActions sx={{ flexWrap: 'wrap', gap: 1, p: 2, pt: 0 }} disableSpacing>
        <Button
          component={Link}
          to={'/catalog/' + product.id}
          aria-label={'Подробнее о товаре «' + product.title + '»'}
          size="small"
          variant="outlined"
        >
          Подробнее
        </Button>
        <Button
          type="button"
          size="small"
          variant="contained"
          disabled={!product.isAvailable}
          onClick={() => onAddToCart(product)}
        >
          {product.isAvailable ? 'Добавить' : 'Недоступно'}
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
