import { Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <Stack component="section" spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography variant="h4" component="h1">404. Страница не найдена</Typography>
      <Button component={Link} to="/" variant="contained">Вернуться на главную</Button>
    </Stack>
  );
}

export default NotFoundPage;
