import { Box, useMediaQuery, useTheme } from '@mui/material';
import General from './General/General';
import { useState } from 'react';
import Security from './Security/Security';
import SettingNotifications from './Notifications/SettingNotifications';
import Billing from './Billing/Billing';
import Analytics from './Analytics/Analytics';
import SettingsNav from './SettingsNav';
import { PageTypes } from '../../types/types';

const Settings = () => {
  const [activePage, setActivePage] = useState('General');
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const renderActivePage = () => {
    switch (activePage) {
      case PageTypes.GENERAL:
      default:
        return <General />;
      case PageTypes.SECURITY:
        return <Security />;
      case PageTypes.NOTIFICATIONS:
        return <SettingNotifications />;
      case PageTypes.BILLING:
        return <Billing />;
      case PageTypes.ANALYTICS:
        return <Analytics />;
    }
  };
  return (
    <Box
      sx={{
        backgroundColor: '#FCFBFC',
        flexDirection: 'row',
        height: isSmallScreen ? '100vh' : 'calc(100vh - 75px)',
        display: 'flex',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
        }}
      >
        <SettingsNav activePage={activePage} setActivePage={setActivePage} />
      </Box>
      <Box
        sx={{
          width: '100%',
          height: '100%',
          color: 'black',
          backgroundColor: '#FCFBFC',
          overflowY: 'auto',
          px: { xs: 0.5, sm: 6 },
          py: 3,
          '&::-webkit-scrollbar': {
            width: '12px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#f1f1f1', // Light gray track
            borderRadius: '15px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#c1c1c1', // Gray thumb
            borderRadius: '10px',
            '&:hover': {
              backgroundColor: '#a0a0a0', // Darker gray on hover
            },
          },
        }}
      >
        {renderActivePage()}
      </Box>
    </Box>
  );
};

export default Settings;
