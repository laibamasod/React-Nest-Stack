import Chart from 'react-apexcharts';
import { useTheme, useMediaQuery } from '@mui/material';
import { ChartProps } from '../../../types/types';

const DonutChart: React.FC<ChartProps> = ({
  series,
  labels,
  colors,
  name,
  value,
  legend,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const chartData: ApexCharts.ApexOptions = {
    labels: labels,
    colors: colors,
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: legend,
      position: isMobile ? 'bottom' : 'right',
      fontSize: isMobile ? '10px' : '12px',
      formatter: (seriesName: string, opts: { seriesIndex: number }) => {
        // Accessing the series value for the specific index and returning it with the name
        const seriesValue = series[opts.seriesIndex];
        return `${seriesName}  ${seriesValue}%`;
      },
    },
    stroke: {
      width: 5,
      colors: ['#ffffff'],
    },
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
          labels: {
            show: true,
            total: {
              show: true,
              label: name || 'Total',
              fontSize: isMobile ? '0.6rem' : '0.8rem',
              fontWeight: '600',
              color: 'black',
              formatter: () => (value ? `${value}K` : ''),
            },
            value: {
              offsetY: -5,
              fontSize: isMobile ? '0.7rem' : '0.9rem',
            },
            name: {
              offsetY: -5,
            },
          },
        },
      },
    },
  };
  return <Chart options={chartData} series={series} type="donut" />;
};

export default DonutChart;
