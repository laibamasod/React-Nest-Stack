import { Box, Typography } from '@mui/material';
import ProgressBar from './ProgressBar';
import TrafficSrc from './TrafficSrc';
import RecycledChart from './RecycledChart';
import GoalsChart from './GoalsChart';
import LineChart from './LineChart';
import ExpensesChart from './ExpensesChart';
const Analytics = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 5,
        maxWidth: '1100px',
      }}
    >
      {/* Title */}
      <Typography variant="h5" fontWeight="bold">
        Analytics
      </Typography>
      <Box
        sx={{
          display: 'grid',
          height: '100%',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gridTemplateRows: 'auto',
        }}
      >
        <Box
          p={1}
          sx={{
            gridColumn: { xs: 'span 12', lg: 'span 5' },
            gridRow: 'span 2',
          }}
        >
          <ProgressBar
            value={93}
            title={'32 of 42 complete'}
            subtitle={'Finish course to get certificate.'}
            heading={'Your Progress'}
          />
        </Box>
        <Box
          p={1}
          sx={{
            gridColumn: { xs: 'span 12', lg: 'span 7' },
            gridRow: 'span 4',
          }}
        >
          <TrafficSrc />
        </Box>
        <Box
          p={1}
          sx={{
            gridColumn: { xs: 'span 12', lg: 'span 5' },
            gridRow: 'span 4',
          }}
        >
          <RecycledChart />
        </Box>
        <Box
          p={1}
          sx={{
            gridColumn: { xs: 'span 12', lg: 'span 7' },
            gridRow: 'span 6',
          }}
        >
          <GoalsChart />
        </Box>
        <Box
          p={1}
          sx={{
            gridColumn: { xs: 'span 12', lg: 'span 5' },
            gridRow: 'span 2',
          }}
        >
          <ProgressBar
            value={93}
            heading={'Your Tasks'}
            title={'22 of 52 complete'}
          />
        </Box>
        <Box p={1} sx={{ gridColumn: 'span 12' }}>
          <LineChart />
        </Box>
        <Box p={1} sx={{ gridColumn: 'span 12' }}>
          <ExpensesChart />
        </Box>
      </Box>
    </Box>
  );
};

export default Analytics;
