import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { DrawerProps } from '@mui/material';
import { sideMenu } from '../../data/sideNav';
import MobileDrawer from './MobileDrawer';
import { SideNavProps } from '../../types/types';
import DesktopDrawer from './DesktopDrawer';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { useMediaQuery, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SettingsProfile from '../Settings/SettingsProfile';

const SideNav: React.FC<SideNavProps> = ({ open, toggleDrawer }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  const defaultStyles: NonNullable<DrawerProps['PaperProps']>['sx'] = {
    height: isSmallScreen ? '100vh' : 'calc(100vh - 75px)',
    overflowY: 'auto',
    position: 'sticky',
    backgroundColor: '#D6E6FF',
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
  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {open && <SettingsProfile />}
      <List sx={{ flexGrow: 1 }}>
        {sideMenu.slice(0, sideMenu.length - 1).map((menuItem) => (
          <ListItem
            key={menuItem.title}
            disablePadding
            sx={{ display: 'block', color: '#475467' }}
          >
            <ListItemButton
              sx={{
                justifyContent: 'center',
                alignItems: 'center',
                px: 4,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 3 : 'auto',
                  justifyContent: 'center',
                  alignItems: 'center',
                  display: 'flex',
                  color: '#475467',
                }}
              >
                <menuItem.icon />
              </ListItemIcon>
              <ListItemText
                primary={menuItem.title}
                sx={{
                  opacity: open ? 1 : 0,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      {isSmallScreen && (
        <ListItem
          key="Dashboard"
          disablePadding
          sx={{ display: 'block', color: '#475467' }}
        >
          <ListItemButton
            sx={{
              justifyContent: 'center',
              alignItems: 'center',
              px: 4,
            }}
            onClick={() => navigate('/feed')}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: open ? 3 : 'auto',
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
                color: '#475467',
              }}
            >
              <DashboardIcon sx={{ color: 'inherit' }} />
            </ListItemIcon>
            <ListItemText
              primary="Dashboard"
              sx={{
                opacity: open ? 1 : 0,
              }}
            />
          </ListItemButton>
        </ListItem>
      )}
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
          sx={{
            px: 4,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: open ? 3 : 'auto',
              color: '#475467',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {React.createElement(sideMenu[sideMenu.length - 1].icon)}
          </ListItemIcon>
          <ListItemText
            primary={sideMenu[sideMenu.length - 1].title}
            sx={{
              opacity: open ? 1 : 0,
            }}
          />
        </ListItemButton>
      </ListItem>
    </Box>
  );
  return (
    <Box>
      {/* Large Screen Drawer */}
      <Box>
        <DesktopDrawer
          defaultStyles={defaultStyles}
          drawer={drawer}
          toggleDrawer={toggleDrawer}
          open={open}
        />
      </Box>

      {/* Small Screen Drawer */}
      <Box>
        <MobileDrawer
          defaultStyles={defaultStyles}
          drawer={drawer}
          toggleDrawer={toggleDrawer}
          open={open}
        />
      </Box>
    </Box>
  );
};

export default SideNav;
