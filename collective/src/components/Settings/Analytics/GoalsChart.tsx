import { Grid, Typography, useMediaQuery, useTheme } from '@mui/material';
import HorizontalBar from './HorizontalBar';
const series = [31.8, 85.4, 25.5, 5.74];
const labels = ['Direct', 'Organic', 'Social', 'Referral'];
const colors = ['#1565D8', '#5F9CF3', '#F572B9', '#96B3FF'];
const GoalsChart = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Grid
      sx={{
        height: '100%',
        borderRadius: 5,
        boxShadow: 3,
        color: 'black',
        backgroundColor: '#F6F9FF',
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <Typography variant={isMobile ? 'subtitle1' : 'h6'} fontWeight={600}>
        Goals
      </Typography>
      <Grid>
        <HorizontalBar series={series} labels={labels} colors={colors} />
      </Grid>
    </Grid>
  );
};

export default GoalsChart;
