import React from 'react';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import ListOutlinedIcon from '@mui/icons-material/ListOutlined';
import { NavDrawerProps } from '../../types/types';

const PersistentDrawer: React.FC<NavDrawerProps> = ({
  drawer,
  toggleDrawer,
  open,
  defaultStyles,
}) => {
  return (
    <>
      <Drawer
        anchor="left"
        variant="permanent"
        open={true}
        sx={{
          alignItems: 'center',
          justifyContent: open ? 'flex-end' : 'center',
          display: { xs: 'block', md: 'none' },
          width: '55px',
        }}
        PaperProps={{
          sx: defaultStyles,
        }}
      >
        <IconButton
          onClick={toggleDrawer}
          sx={{ color: '#475467', py: 3.5, borderRadius: 0 }}
        >
          <ListOutlinedIcon sx={{ width: 28, height: 28 }} />
        </IconButton>
      </Drawer>
      <Drawer
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
          },

          display: { xs: 'none', md: 'block' },
        }}
        PaperProps={{
          sx: defaultStyles,
        }}
        variant="permanent"
        anchor="left"
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default PersistentDrawer;
