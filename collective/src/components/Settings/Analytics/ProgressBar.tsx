import { Typography, useTheme, useMediaQuery, Grid } from '@mui/material';
import ReactApexChart from 'react-apexcharts';
import { ProgressProps } from '../../../types/types';

const ProgressBar: React.FC<ProgressProps> = ({
  value,
  heading,
  title,
  subtitle,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: 'radialBar',
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '50%',
        },
        track: {
          background: '#e7e7e7',
        },
        dataLabels: {
          name: {
            show: false,
          },
          value: {
            fontSize: isMobile ? '15px' : '18px',
            fontWeight: 600,
            offsetY: isMobile ? 5 : 6,
            formatter: (val: number) => `${val}%`,
          },
        },
      },
    },
    fill: {
      colors: ['#D1D0F5'],
    },
    states: {
      hover: {
        filter: {
          type: 'none',
        },
      },
    },
  };

  return (
    <Grid
      container
      sx={{
        borderRadius: 5,
        boxShadow: 3,
        color: 'black',
        backgroundColor: '#F6F9FF',
        p: 3,
      }}
    >
      <Typography variant={isMobile ? 'subtitle1' : 'h6'} fontWeight={600}>
        {heading}
      </Typography>
      <Grid container direction="row" alignItems={'center'}>
        <Grid item xs={6} sm={3} md={3} lg={4} xl={3}>
          <ReactApexChart
            series={[value]}
            height={125}
            width={100}
            options={chartOptions}
            type="radialBar"
          />
        </Grid>
        <Grid item xs={6} sm={8} md={9} lg={8} xl={9}>
          <Typography
            variant={isMobile ? 'body2' : 'h6'}
            fontWeight={'bold'}
            fontSize={isMobile ? '0.8rem' : '1rem'}
          >
            {title}
            <Typography
              variant="body2"
              color="text.secondary"
              fontSize={isMobile ? '0.75rem' : '0.9rem'}
            >
              {subtitle}
            </Typography>
          </Typography>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default ProgressBar;
