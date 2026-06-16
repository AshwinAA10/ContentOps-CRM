import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#4f46e5', // Tailwind indigo-600
      light: '#818cf8', // Tailwind indigo-400
      dark: '#3730a3', // Tailwind indigo-800
    },
    secondary: {
      main: '#9333ea', // Tailwind purple-600
    },
    background: {
      default: '#FAFBFC', // Requested premium neutral background
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Inter", "Geist", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 16, // Requested rounded corners (16-20px)
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '8px 16px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)', // Subtle shadow
          border: '1px solid #e5e7eb', // Tailwind gray-200
        },
      },
    },
  },
});
