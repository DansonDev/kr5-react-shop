import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <Paper
      component="section"
      variant="outlined"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
        alignItems: 'center',
        gap: 3,
        p: { xs: 2, sm: 4 },
        bgcolor: '#f1f3f5'
      }}
    >
      <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>Техника для дома и кухни</Typography>
        <Typography color="text.secondary">Кофемашины, чайники, наушники и портативные колонки.</Typography>
        <Button component={Link} to="/catalog" variant="contained">Перейти в каталог</Button>
        <Button href={import.meta.env.BASE_URL + 'before/'}>Версия до доработки</Button>
      </Stack>
      <Box
        component="img"
        src={import.meta.env.BASE_URL + 'images/headphones.webp'}
        alt="Беспроводные наушники"
        width={400}
        height={400}
        sx={{ width: '100%', height: 'auto', maxHeight: 290, objectFit: 'contain', borderRadius: 1 }}
      />
    </Paper>
  );
}

export default HomePage;
