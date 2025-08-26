import { Box, Typography } from '@mui/material';

const Tooltip = ({ date, value }: { date: string; value: number }) => (
  <Box
    sx={{
      padding: '10px',
      textAlign: 'center',
      backgroundColor: '#5F9CF3',
      borderRadius: '5px',
      color: 'white',
    }}
  >
    <Typography sx={{ fontSize: '5px' }}>{date}</Typography>
    <Typography sx={{ fontSize: '15px' }}>{value}%</Typography>
  </Box>
);

export default Tooltip;
