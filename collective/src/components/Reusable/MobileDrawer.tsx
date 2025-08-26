import { Box } from '@mui/material';
import MuiDrawer from '@mui/material/Drawer';
import { NavDrawerProps } from '../../types/types';

const MobileDrawer: React.FC<NavDrawerProps> = ({
  defaultStyles,
  drawer,
  toggleDrawer,
  open,
}) => {
  return (
    <Box>
      <MuiDrawer
        open={open}
        onClose={toggleDrawer}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: '240px',
          },
        }}
        PaperProps={{
          sx: defaultStyles,
        }}
      >
        {drawer}
      </MuiDrawer>
    </Box>
  );
};

export default MobileDrawer;
