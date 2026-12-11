import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1e3a8a' },
    secondary: { main: '#6d28d9' },
    success: { main: '#166534' },
    warning: { main: '#a16207' },
    error: { main: '#9f1239' },
    background: { default: '#f5f7fb' }
  },
  shape: { borderRadius: 10 },
  typography: { fontFamily: 'system-ui, Arial, sans-serif' }
});
