import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { NavLink } from 'react-router-dom';

const menu = [
  { to: '/', text: 'Главная' },
  { to: '/catalog', text: 'Каталог' },
  { to: '/order', text: 'Заявка' },
  { to: '/cart', text: 'Корзина' }
];

function Header({ addedCount }) {
  return (
    <AppBar position="static" component="header" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar sx={{ gap: 1, flexWrap: 'wrap', py: 1 }}>
        <Typography variant="h6" component="p" sx={{ flexGrow: 1 }}>
          React Shop
        </Typography>
        <Box component="nav" aria-label="Основная навигация" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {menu.map(({ to, text }) => (
            <Button
              key={to}
              component={NavLink}
              to={to}
              end={to === '/'}
              color="inherit"
              startIcon={to === '/cart' ? <ShoppingCartIcon /> : undefined}
              sx={{
                '&.active': { color: 'primary.main', backgroundColor: 'action.selected' },
                '&.Mui-focusVisible': { outline: '2px solid currentColor', outlineOffset: '-2px' }
              }}
            >
              {text}{to === '/cart' && addedCount > 0 ? ' (' + addedCount + ')' : ''}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
