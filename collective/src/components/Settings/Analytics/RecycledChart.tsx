import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import DonutChart from './DonutChart';
import PrimaryButton from '../../Reusable/formElements/PrimaryButton';

const RecycledChart = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const series = [32, 25, 22, 11];
  const labels = ['Text', 'Images', 'Documents', 'Videos'];
  const colors = ['#1565D8', '#5F9CF3', '#96B3FF', '#F572B9'];

  return (
    <Box
      sx={{
        borderRadius: 5,
        boxShadow: 3,
        color: 'black',
        backgroundColor: '#F6F9FF',
        p: 3,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        gap: 1,
      }}
    >
      {/* Title */}
      <Typography variant={isMobile ? 'subtitle1' : 'h6'} fontWeight={600}>
        Recycled
      </Typography>
      <Box
        sx={{
          minWidth: isMobile ? 250 : 300,
          alignSelf: 'center',
        }}
      >
        <DonutChart
          series={series}
          labels={labels}
          colors={colors}
          value={47.1}
          legend={true}
        />
      </Box>
      <PrimaryButton
        sx={{
          width: '100%',
          height: 45,
          backgroundColor: 'white',
          color: 'grey',
          alignSelf: 'center',
        }}
      >
        Read Full Report
      </PrimaryButton>
    </Box>
  );
};

export default RecycledChart;
