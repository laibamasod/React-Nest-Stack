import { Grid, Typography, useMediaQuery, useTheme } from '@mui/material';
import DonutChart from './DonutChart';
import HorizontalBar from './HorizontalBar';

const TrafficSrc = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const chartData = {
    series: [37.5, 33.6, 11, 6],
    labels: ['Channel pages', 'Direct or unknown', 'Search', 'External'],
    colors: ['#1A52E1', '#4473EA', '#6792FF', '#96B3FF'],
  };
  return (
    <Grid
      sx={{
        borderRadius: 5,
        height: '100%',
        boxShadow: 3,
        color: 'black',
        backgroundColor: '#F6F9FF',
        padding: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
      }}
    >
      {/* Title */}
      <Typography variant={isMobile ? 'subtitle1' : 'h6'} fontWeight={600}>
        Traffic source types
        <Typography variant="body2" color="text.secondary" mb={2}>
          Views • Last 28 days
        </Typography>
      </Typography>

      <Grid direction={'row'} container>
        {/* Donut Chart */}
        <Grid xs={12} sm={6} md={5}>
          <DonutChart
            series={chartData.series}
            labels={chartData.labels}
            colors={chartData.colors}
            name="Traffic sources"
            value={66}
          />
        </Grid>
        {/* Apex Bar Chart */}
        <Grid xs={12} sm={6} md={7} alignContent={'center'}>
          <HorizontalBar
            series={chartData.series}
            labels={chartData.labels}
            colors={chartData.colors}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default TrafficSrc;
