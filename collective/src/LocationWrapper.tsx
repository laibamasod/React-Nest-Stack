import { useLocation } from 'react-router-dom';
import { useTheme, useMediaQuery } from '@mui/material';
import Header from './components/Reusable/Header';
import { routes } from './Routes';

const LocationWrapper = () => {
  const location = useLocation();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  // Extract paths dynamically
  const validPaths = new Set<string>();
  const extractPaths = (routesArray: typeof routes) => {
    routesArray.forEach((route) => {
      if (route.path) validPaths.add(route.path);
      if (route.children) extractPaths(route.children);
    });
  };

  extractPaths(routes);

  // Pages that shouldn't have a header
  const noHeaderPages = new Set(['/login', '/register', '/']);
  if (isSmallScreen) {
    noHeaderPages.add('/settings');
    noHeaderPages.add('/chats');
  }

  // Check if the current page is valid
  const isMissingPage = !validPaths.has(location.pathname);
  return (
    <div>
      {!noHeaderPages.has(location.pathname) && !isMissingPage && (
        <Header activePage={location.pathname.slice(1) || 'Feed'} />
      )}
    </div>
  );
};

export default LocationWrapper;
