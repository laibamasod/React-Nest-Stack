import { Box, Grid, Typography, useTheme, useMediaQuery } from '@mui/material';
import PrimaryButton from '../../Reusable/formElements/PrimaryButton';

const Subscription = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <Box
      sx={{
        backgroundColor: 'var(--contrast)',
        color: '#FFFFFF',
        borderRadius: '12px',
        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
      }}
    >
      <Grid
        container
        display={'flex'}
        p={isMobile ? 2 : 3}
        gap={1}
        alignItems={isMobile ? 'center' : 'flex-start'}
        justifyContent={'space-between'}
      >
        <Grid item xs={4.5} md={12}>
          <Typography variant="body2" fontSize={isMobile ? '9px' : '12px'}>
            Your plan
          </Typography>
          <Typography
            variant={isMobile ? 'subtitle1' : 'h5'}
            fontSize={isMobile ? '0.8rem' : '1.2rem'}
            fontWeight={'bold'}
          >
            Pro Annual
          </Typography>
          <Typography variant="body2" fontSize={isMobile ? '9px' : '12px'}>
            Renews on Nov. 2021
          </Typography>
        </Grid>
        <Grid item>
          <PrimaryButton
            sx={{
              height: isMobile ? '30px' : '40px',
              width: isMobile ? '120px' : '160px',
              p: 1.5,
              fontSize: isMobile ? '0.56rem' : '0.8rem',
              backgroundColor: 'transparent',
              border: '0.5px solid white',
              fontWeight: '500',
              boxShadow: 1,
            }}
          >
            Cancel Subscription
          </PrimaryButton>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Subscription;
