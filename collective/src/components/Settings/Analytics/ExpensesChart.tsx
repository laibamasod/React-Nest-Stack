import { useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import Chart from 'react-apexcharts';
const tabLabels = ['Weekly', 'Monthly', 'Yearly'];
const ExpensesChart = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [tabIndex, setTabIndex] = useState(0);

  const handleTabClick = (index: number) => {
    setTabIndex(index);
  };

  // Chart Data
  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false },
    },
    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      labels: {
        style: {
          fontSize: isMobile ? '7.5px' : '12px',
        },
      },
    },
    yaxis: {
      min: 0,
      max: 4000,
      labels: {
        formatter: (value: number) => `${value / 1000}K`,
        style: {
          fontSize: isMobile ? '7.5px' : '12px',
        },
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '35%',
      },
    },
    legend: {
      position: 'bottom',
      markers: {
        radius: 10,
      },
    },
    colors: ['#1565D8', '#F572B9'],
    dataLabels: { enabled: false },
  };

  const chartSeries = [
    {
      name: 'Income',
      data: [3500, 2200, 1500, 3400, 2100, 1200, 500],
    },
    {
      name: 'Expenses',
      data: [1800, 900, 400, 1500, 1200, 600, 300],
    },
  ];

  return (
    <Box
      sx={{
        borderRadius: 3,
        backgroundColor: '#F8FAFD',
        boxShadow: 2,
        p: 3,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'flex-start',
      }}
    >
      {/* Heading */}
      <Typography
        variant={isMobile ? 'subtitle1' : 'h6'}
        fontWeight="bold"
        mb={1}
      >
        Expenses
      </Typography>

      {/* Tabs */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          backgroundColor: '#e8f1fd',
          justifyContent: 'flex-start',
          alignSelf: 'flex-start',
          borderRadius: 10,
          p: 1,
          height: '100%',
        }}
      >
        {tabLabels.map((label, index) => (
          <Box
            key={index}
            sx={{
              textTransform: 'none',
              color: tabIndex === index ? '#fff' : '#000',
              backgroundColor:
                tabIndex === index ? 'var(--contrast)' : '#e8f1fd',
              borderRadius: 10,
              px: isMobile ? 1.5 : 3,
              py: 1.3,
              cursor: 'pointer',
              fontSize: isMobile ? '0.6rem' : '1rem',
            }}
            onClick={() => handleTabClick(index)}
          >
            {label}
          </Box>
        ))}
      </Box>

      {/* Chart */}
      <Chart
        options={chartOptions}
        series={chartSeries}
        type="bar"
        height={250}
      />
    </Box>
  );
};

export default ExpensesChart;
