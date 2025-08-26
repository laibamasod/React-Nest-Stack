import React from 'react';
import MuiDrawer from '@mui/material/Drawer';
import { useTheme, Theme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import ListOutlinedIcon from '@mui/icons-material/ListOutlined';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { NavDrawerProps } from '../../types/types';

const openedMixin = (theme: Theme) => ({
  width: '240px',
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme: Theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(10)} + 1px)`,
});

const DesktopDrawer: React.FC<NavDrawerProps> = ({
  defaultStyles,
  drawer,
  toggleDrawer,
  open,
}) => {
  const theme = useTheme();

  return (
    <MuiDrawer
      variant="permanent"
      open={open}
      sx={{
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        ...(open && {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': {
            ...openedMixin(theme),
          },
          display: { xs: 'none', md: 'block' },
        }),
        ...(!open && {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': {
            ...closedMixin(theme),
          },
        }),
      }}
      PaperProps={{
        sx: defaultStyles,
      }}
    >
      {/* Menu for large screen */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: open ? 'flex-end' : 'center',
          p: theme.spacing(1),
          ...theme.mixins.toolbar,
        }}
      >
        <IconButton onClick={toggleDrawer} sx={{ color: '#475467' }}>
          {open ? <ChevronLeftIcon /> : <ListOutlinedIcon />}
        </IconButton>
      </Box>
      <Divider />
      {drawer}
    </MuiDrawer>
  );
};

export default DesktopDrawer;
