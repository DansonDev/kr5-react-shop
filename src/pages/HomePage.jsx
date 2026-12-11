import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <Paper component="section" variant="outlined" sx={{ p: { xs: 2, sm: 4 } }}>
      <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h1">Учебный интернет-магазин</Typography>
        <Typography>Техника для кухни и дома, наушники и портативные колонки.</Typography>
        <Button component={Link} to="/catalog" variant="contained">Перейти в каталог</Button>
      </Stack>
    </Paper>
  );
}

export default HomePage;
