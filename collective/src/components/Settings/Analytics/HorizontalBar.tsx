import { Grid, Typography, useMediaQuery, useTheme } from '@mui/material';
import { ChartProps } from '../../../types/types';
const HorizontalBar: React.FC<ChartProps> = ({ series, labels, colors }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Grid display={'flex'} flexDirection={'column'} gap={1}>
      {series.map((value, index) => (
        <Grid key={index} mb={1}>
          <Typography
            variant="body1"
            fontWeight="bold"
            fontSize={isMobile ? '0.7rem' : '14px'}
          >
            {labels[index]} - {value}%
          </Typography>
          {/* Simulating a horizontal bar */}
          <Grid
            sx={{
              height: 6,
              bgcolor: '#e0e0e0',
              borderRadius: 3,
            }}
          >
            <Grid
              sx={{
                width: `${value}%`,
                height: '100%',
                bgcolor: colors && colors[index] ? colors[index] : '#F6F9FF',
                borderRadius: 3,
              }}
            />
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
};

export default HorizontalBar;
