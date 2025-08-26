// theme.ts
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material';
import { ReactNode, useMemo, useState, useEffect } from 'react';
import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    customBold: React.CSSProperties;
  }

  // Allow configuration using `createTheme`
  interface TypographyVariantsOptions {
    customBold?: React.CSSProperties;
  }
}

// Update the `Typography` component's `variant` prop to include the custom variant
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    customBold: true;
  }
}

// Define the light theme
const lightTheme = {
  background: '#fffdfc',
  contrast: '#1565D8E5',
  text: '#8692A6',
};

// Create the MUI theme using lightTheme
const createMuiTheme = (theme: typeof lightTheme) =>
  createTheme({
    palette: {
      background: {
        default: theme.background,
      },
      text: {
        primary: theme.text,
      },
      primary: {
        main: theme.contrast,
      },
    },
    typography: {
      fontFamily: "'Inter', sans-serif",
      customBold: {
        ...createTheme().typography.h6,
        fontSize: '1.25rem',
        fontWeight: 'bold',
        color: '#333',
      },
    },
    components: {
      // Override TextField component to apply black text to input fields
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiInputBase-input': {
              color: 'black', // Black text color for input text
            },
          },
        },
      },
      // Override Select component for black text color
      MuiSelect: {
        styleOverrides: {
          root: {
            '& .MuiSelect-select': {
              color: 'black', // Black text color for selected option
            },
          },
        },
      },
      // Override MenuItem component to ensure black text color for dropdown items
      MuiMenuItem: {
        styleOverrides: {
          root: {
            color: 'black', // Black text color for menu items
          },
        },
      },
    },
  });

// ThemeProvider component
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState(lightTheme);

  // Update CSS variables for non-MUI components
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--background',
      theme.background
    );
    document.documentElement.style.setProperty('--contrast', theme.contrast);
    document.documentElement.style.setProperty('--text', theme.text);
    document.documentElement.style.setProperty(
      'font-family',
      "'Inter', sans-serif"
    );
  }, [theme]);

  const muiTheme = useMemo(() => createMuiTheme(theme), [theme]);

  return <MuiThemeProvider theme={muiTheme}>{children}</MuiThemeProvider>;
};
