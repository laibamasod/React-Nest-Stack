import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import NotFoundImage from '/404.jpg';
const Missing = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        textAlign: 'center',
        gap: 3,
      }}
    >
      <Box
        component="img"
        src={NotFoundImage}
        alt="Oops, 404 Not Found"
        sx={{ maxWidth: 500 }}
      />
      <Typography variant="h5">Page Not Found</Typography>
      <Button component={Link} to="/" variant="contained">
        Visit Our Homepage
      </Button>
    </Box>
  );
};

export default Missing;
