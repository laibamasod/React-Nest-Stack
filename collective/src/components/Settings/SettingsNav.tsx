import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import React, { useEffect, useState } from 'react';
import SettingsProfile from './SettingsProfile';
import { DrawerProps, useMediaQuery, useTheme } from '@mui/material';
import { SettingsNavProps } from '../../types/types';
import { sideMenu } from '../../data/settingsNav';
import PersistentDrawer from '../Reusable/PersistentDrawer';
import MobileDrawer from '../Reusable/MobileDrawer';
import useAuth from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';

const SettingsNav: React.FC<SettingsNavProps> = ({
  activePage,
  setActivePage,
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const defaultStyles: NonNullable<DrawerProps['PaperProps']>['sx'] = {
    backgroundColor: '#F5F9FF',
    height: isSmallScreen ? '100vh' : 'calc(100vh - 75px)',
    overflowY: 'auto',
    position: 'sticky',
    borderRight: 'none',
    '&::-webkit-scrollbar': {
      width: '5px',
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: '#f1f1f1', // Light gray track
      borderRadius: '10px',
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: '#c1c1c1', // Gray thumb
      borderRadius: '10px',
      '&:hover': {
        backgroundColor: '#a0a0a0', // Darker gray on hover
      },
    },
  };

  const [navSettingsOpen, setNavSettingsOpen] = useState(false);
  const toggleDrawer = () => {
    setNavSettingsOpen((prev) => !prev);
  };
  const { setAuth } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuth(null); // Clears auth state (logs out user)
    navigate('/login'); // Redirect to login page
  };
  useEffect(() => {
    setNavSettingsOpen(false); // Close the drawer when activePage changes
  }, [activePage]); // Depend on activePage

  const drawer = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <SettingsProfile />
      <List sx={{ flexGrow: 1 }}>
        {sideMenu.slice(0, sideMenu.length - 1).map((menuItem) => (
          <ListItem
            key={menuItem.title}
            disablePadding
            sx={{
              display: 'block',
            }}
          >
            <ListItemButton
              sx={{
                color: activePage === menuItem.title ? 'white' : 'black',
                justifyContent: 'center',
                alignItems: 'center',
                px: 4,
                backgroundColor:
                  activePage === menuItem.title
                    ? 'var(--contrast)'
                    : 'transparent',
                '&:hover': {
                  backgroundColor: 'var(--contrast)',
                  color: 'white',
                },
              }}
              onClick={() => setActivePage(menuItem.title)}
            >
              <ListItemIcon
                sx={{
                  color: 'inherit',
                  minWidth: 'auto',
                  mr: 2,
                  '&:hover': {
                    color: 'inherit',
                    justifyContent: 'center',
                    alignItems: 'center',
                    display: 'flex',
                  },
                }}
              >
                <menuItem.icon sx={{ color: 'inherit' }} />
              </ListItemIcon>
              <ListItemText primary={menuItem.title} />
            </ListItemButton>
          </ListItem>
        ))}
        {isSmallScreen && (
          <ListItem
            key="Dashboard"
            disablePadding
            sx={{
              display: 'block',
            }}
          >
            <ListItemButton
              sx={{
                color: activePage === 'Dashboard' ? 'white' : 'black',
                justifyContent: 'center',
                alignItems: 'center',
                px: 4,
                backgroundColor:
                  activePage === 'Dashboard'
                    ? 'var(--contrast)'
                    : 'transparent',
                '&:hover': {
                  backgroundColor: 'var(--contrast)',
                  color: 'white',
                },
              }}
              onClick={() => navigate('/feed')}
            >
              <ListItemIcon
                sx={{
                  color: 'inherit',
                  minWidth: 'auto',
                  mr: 2,
                  '&:hover': {
                    color: 'inherit',
                    justifyContent: 'center',
                    alignItems: 'center',
                    display: 'flex',
                  },
                }}
              >
                <DashboardIcon sx={{ color: 'inherit' }} />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>
        )}
      </List>
      {/* Last item aligned at the bottom */}
      <ListItem
        key={sideMenu[sideMenu.length - 1].title}
        disablePadding
        sx={{
          color: '#475467',
          marginTop: 'auto',
          marginBottom: '1rem',
        }}
      >
        <ListItemButton
          onClick={() => handleLogout()}
          sx={{
            color: 'black',
            justifyContent: 'center',
            alignItems: 'center',
            px: 4,
            '&:hover': {
              backgroundColor: 'var(--contrast)',
              color: 'white',
            },
          }}
        >
          <ListItemIcon
            sx={{
              color: 'inherit',
              minWidth: 'auto',
              mr: 2,
              '&:hover': {
                color: 'inherit',
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
              },
            }}
          >
            {React.createElement(sideMenu[sideMenu.length - 1].icon, {
              sx: { color: 'inherit' },
            })}
          </ListItemIcon>
          <ListItemText primary={sideMenu[sideMenu.length - 1].title} />
        </ListItemButton>
      </ListItem>
    </Box>
  );

  return (
    <Box>
      {/* Desktop Drawer */}
      <Box>
        <PersistentDrawer
          drawer={drawer}
          open={navSettingsOpen}
          toggleDrawer={toggleDrawer}
          defaultStyles={defaultStyles}
        />
      </Box>
      {/* Mobile Drawer */}
      <Box>
        <MobileDrawer
          drawer={drawer}
          open={navSettingsOpen}
          toggleDrawer={toggleDrawer}
          defaultStyles={defaultStyles}
        />
      </Box>
    </Box>
  );
};

export default SettingsNav;
