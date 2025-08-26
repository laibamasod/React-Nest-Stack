import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import Chart from 'react-apexcharts';
import { lineData } from '../../../data/lineData';
import Tooltip from './Tooltip';
import ReactDOMServer from 'react-dom/server';
const LineChart = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      id: 'click-through-rate-chart',
      toolbar: { show: false },
    },
    xaxis: {
      categories: Array.from({ length: 10 }, (_, i) => i * 100),
      labels: {
        style: {
          fontSize: isMobile ? '6px' : '12px',
        },
      },
    },
    yaxis: {
      min: 0,
      max: 225,
      tickAmount: 5,
      labels: {
        formatter: (value: number) => `${value}%`,
        style: {
          fontSize: isMobile ? '6px' : '12px',
        },
      },
    },
    stroke: { curve: 'straight', width: 2, colors: ['var(--contrast)'] },
    tooltip: {
      enabled: true,
      shared: false,
      custom: function ({
        series,
        seriesIndex,
        dataPointIndex,
      }: {
        series: number[][];
        seriesIndex: number;
        dataPointIndex: number;
      }) {
        const timestamps = Date.now();
        const date = new Date(timestamps);
        // Format the date: "Day, Date, Time"
        const formattedDate = `${date.toLocaleString('en-US', { weekday: 'short' })}, ${date.getDate()} ${date.toLocaleString('en-US', { month: 'short' })} ${date.getFullYear()} - ${date.toLocaleTimeString()}`;
        const value = series[seriesIndex][dataPointIndex];

        return ReactDOMServer.renderToString(
          <Tooltip date={formattedDate} value={value} />
        );
      },
    },
  };

  const chartSeries: { name: string; data: number[] }[] = [
    {
      name: 'Click-through rate',
      data: [25, 200, 80, 120, 40, 180, 150, 70, 30, 20],
    },
  ];

  return (
    <Box
      sx={{
        backgroundColor: '#F8FAFD',
        borderRadius: 3,
        boxShadow: 2,
        p: isMobile ? 1 : 2,
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'center',
      }}
    >
      {/* Top Stats Section */}
      <Box
        sx={{
          backgroundColor: 'white',
          borderRadius: 2,
          boxShadow: 1,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {lineData.map((item) => (
          <Box
            sx={{
              minHeight: '90px',
              flex: 1,
              height: 'auto',
              display: 'flex',
              justifyContent: 'center',
              flexDirection: 'column',
              alignItems: 'center',
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: 'var(--contrast)',
                color: 'white',
                borderRadius: 2,
                cursor: 'default',
                boxShadow: '0px 0px 2px 0px rgba(0,0,0,0.6)',
              },
            }}
          >
            <Typography
              variant="body2"
              color="textSecondary"
              fontWeight="regular"
              sx={{
                fontSize: isMobile ? '8.75px' : '11px',
                color: 'inherit',
                height: isMobile ? '24px' : 'auto',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'flex-start',
              }}
            >
              {item.label}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 'bold',
                fontSize: isMobile ? '14px' : '20px',
                color: 'inherit',
                borderRadius: 2,
              }}
            >
              {item.value}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Line Chart */}
      <Chart
        options={chartOptions}
        series={chartSeries}
        type="line"
        height={250}
      />
    </Box>
  );
};

export default LineChart;
