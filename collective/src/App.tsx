import { ThemeProvider } from './context/ThemeContext';
import { CssBaseline } from '@mui/material';
import { useRoutes } from 'react-router-dom';
import { routes } from './Routes';
import LocationWrapper from './LocationWrapper';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient = new QueryClient();
function App() {
  const element = useRoutes(routes);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <CssBaseline />
        <LocationWrapper />
        {element}
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
